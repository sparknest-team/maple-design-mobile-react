"use client";
import { IconRight } from "@maple-design/icons-react/icon-right";
import { IconCheck } from "@maple-design/icons-react/icon-check";
import { IconLoading } from "@maple-design/icons-react/icon-loading";
import { FormFieldContext } from "../form/context";
import { Checkbox } from "../checkbox/Checkbox";
import { isInteractiveAriaRole } from "../utils/aria-role";
import { isEditable } from "../utils/is-editable";
import { anchorDirection } from "../trigger/anchor-direction";
import { cascaderPanelProps } from "./props";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { eventOriginatesWithin } from "../_utils/event-origin";
import { useOptionFocus } from "./use-option-focus";
import { forwardRef, useId, useImperativeHandle, useRef, useState } from "react";
import type { HTMLAttributes, KeyboardEvent, ReactNode, Ref } from "react";
import { VirtualList, type ListVirtualListProps, type ListExpose } from "../list/VirtualList";
import Empty from "../empty";
import { useI18n } from "../locale-provider/LocaleProvider";
import type { CascaderOptionInfo } from "./options";
import { useCascaderPanel, type CascaderPanelStateProps } from "./use-panel";

// Option controls belong to the Cascader field and do not register as form fields.
const optionFieldContext = {};

export interface CascaderPanelProps extends CascaderPanelStateProps, Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "children"> {
  expandTrigger?: "click" | "hover";
  virtualListProps?: ListVirtualListProps<CascaderOptionInfo>;
  empty?: ReactNode;
  renderOption?: (data: CascaderOptionInfo) => ReactNode;
}

export function optionContent(node: CascaderOptionInfo, renderOption?: CascaderPanelProps["renderOption"]) {
  if (renderOption) return renderOption(node);
  return node.render ? node.render() : node.label;
}

export function ownsOptionClick(event: MouseEvent, option: HTMLElement) {
  for (const target of event.composedPath()) {
    if (target === option) return true;
    const element = target as HTMLElement;
    if (element.nodeType !== 1) continue;
    if (element.matches("button, a[href], input, select, textarea, summary, audio[controls], video[controls]") ||
      isInteractiveAriaRole(element.getAttribute("role")) ||
      (element.hasAttribute("contenteditable") && isEditable(element)) ||
      (element.hasAttribute("tabindex") && element.tabIndex >= 0)) return false;
    if (element.localName === "label" && ((element as HTMLLabelElement).htmlFor ||
      element.querySelector("input, button, select, textarea"))) return false;
  }
  return false;
}

const PanelControl = forwardRef<HTMLDivElement,CascaderPanelProps>((props,ref) => {
  const { options, value, defaultValue, multiple, pathMode, checkStrictly, expandChild, fieldNames, loadMore,
    onValueChange, onChange, expandTrigger = "click", empty, renderOption: customOption, className, ...attrs } = props;
  const panel = useCascaderPanel({
    options, defaultValue, multiple, pathMode, checkStrictly, expandChild, fieldNames, loadMore,
    onValueChange, onChange, ...(Object.hasOwn(props, "value") ? { value } : {}),
  });
  return <PanelColumns rootRef={ref} {...attrs} {...{ panel, multiple, checkStrictly, loadMore, expandTrigger, empty, renderOption: customOption, className }} />;
});
export const CascaderPanel = withPropsDefaults<CascaderPanelProps,HTMLDivElement>(PanelControl,cascaderPanelProps);

type ColumnsProps = Omit<CascaderPanelProps, keyof CascaderPanelStateProps> &
  Pick<CascaderPanelProps, "multiple" | "checkStrictly" | "loadMore"> & {
    stepNavigation?: boolean;
    rootRef?: Ref<HTMLDivElement>;
    panel: ReturnType<typeof useCascaderPanel>;
    activateOptionRef?: Ref<(origin: HTMLElement) => boolean>;
  };

export function PanelColumns({stepNavigation = false, virtualListProps, rootRef, panel, activateOptionRef, multiple, checkStrictly, loadMore, expandTrigger = "click", empty, renderOption: customOption, className, ...attrs}: ColumnsProps) {
  const base = useId();
  const { t } = useI18n();
  const [active, setActive] = useState<string>();
  const [requestedLevel, setRequestedLevel] = useState<number>();
  const lastLevel = panel.columns.length - 1;
  const levelShown = Math.min(requestedLevel ?? lastLevel, lastLevel);
  function expand(node: CascaderOptionInfo, origin: HTMLElement) {
    setRequestedLevel(undefined);
    const alreadyPending = panel.isPending(node.key);
    const request = panel.expand(node);
    if (alreadyPending) return;
    const view = origin.ownerDocument.defaultView;
    void request.catch((error: unknown) => {
      if (typeof view?.reportError === "function") view.reportError(error);
      else console.error(error);
    });
  }
  const nodes = useRef(new Map<string, HTMLLIElement>());
  const viewports = useRef(new Map<number,ListExpose>());
  const optionFocus = useOptionFocus();
  function focusOption(node: CascaderOptionInfo, origin: HTMLLIElement) {
    optionFocus.request(node.key, origin);
    const viewport = viewports.current.get(node.path.length - 1);
    viewport?.scrollIntoView({index:node.index,align:"auto"});
    const target = nodes.current.get(node.key);
    if (target) optionFocus.complete(node.key, target, panel.canInteract);
  }
  const pending = useRef<{ key: string; origin: HTMLLIElement } | undefined>(undefined);
  useLayoutEffect(() => {
    const move = pending.current;
    if (!move) return;
    const origin = move.origin;
    const child = panel.columns.find(col => col[0]?.parent?.key === move.key)?.find(item => !item.disabled);
    if (origin.isConnected && (origin.getRootNode() as Document | ShadowRoot).activeElement === origin && child) {
      focusOption(child, origin);
    }
    if (child || !panel.isPending(move.key)) pending.current = undefined;
  });
  const entryColumn = panel.columns[stepNavigation ? levelShown : 0];
  const all = stepNavigation ? entryColumn : panel.columns.flat();
  const tabKey = all.find(item => item.key === active && !item.disabled)?.key ??
    entryColumn.find(item => !item.disabled && panel.status(item).checked)?.key ??
    entryColumn.find(item => !item.disabled)?.key ?? entryColumn[0]?.key;

  useImperativeHandle(activateOptionRef, () => origin => {
    if (tabKey === undefined || panel.canInteract?.() === false) return false;
    const node = panel.tree.byKey.get(tabKey);
    if (!node || node.disabled) return false;
    expand(node, origin);
    panel.select(node);
    return true;
  });

  function keyDown(event: KeyboardEvent<HTMLLIElement>, node: CascaderOptionInfo) {
    if (panel.canInteract?.() === false || event.target !== event.currentTarget || event.defaultPrevented || event.nativeEvent.isComposing ||
      event.keyCode === 229 || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const { key } = event;
    if (!["Enter", " ", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(key)) return;
    event.preventDefault();
    optionFocus.cancel();
    const activate = key === "Enter" || key === " ";
    const move = pending.current;
    if (!activate || move?.origin !== event.currentTarget || move.key !== node.key) pending.current = undefined;
    if (key === "ArrowUp" || key === "ArrowDown") {
      const siblings = node.parent?.children ?? panel.columns[0];
      const direction = key === "ArrowDown" ? 1 : -1;
      for (let offset = 1; offset <= siblings.length; offset++) {
        const sibling = siblings[(node.index + offset * direction + siblings.length) % siblings.length];
        if (!sibling.disabled) { focusOption(sibling, event.currentTarget); break; }
      }
      return;
    }
    if (node.disabled) return;
    if (activate) {
      if (key !== " " || !multiple || (loadMore && !node.children && !node.isLeaf)) {
        if (stepNavigation && !node.isLeaf) pending.current = {key: node.key, origin: event.currentTarget};
        expand(node, event.currentTarget);
      }
      panel.select(node);
      return;
    }
    const el = event.currentTarget;
    const direction = anchorDirection(el, "ltr");
    if ((key === "ArrowRight") !== (direction === "rtl")) {
      if (!node.isLeaf) {
        pending.current = { key: node.key, origin: el };
        expand(node, event.currentTarget);
      }
    } else if (node.parent) {
      if (stepNavigation) {
        optionFocus.request(node.parent.key, el);
        setRequestedLevel(node.parent.level);
        viewports.current.get(node.parent.level)?.scrollIntoView({index:node.parent.index,align:"auto"});
      } else {
        expand(node.parent, el);
        focusOption(node.parent, el);
      }
    }
  }

  function renderOption(node:CascaderOptionInfo, level:number) {
    const { checked, indeterminate } = panel.status(node);
    const checkbox = multiple && !node.selectionDisabled;
    const role = checkbox ? "menuitemcheckbox" : !multiple && (checkStrictly || node.isLeaf) ? "menuitemradio" : "menuitem";
    const expanded = panel.expanded.has(node.key) && !!panel.columns[level + 1]?.length;
    return <li key={node.key} ref={el => { if (!el) { nodes.current.delete(node.key); return; }
      nodes.current.set(node.key, el);
      if (!stepNavigation || levelShown === level) optionFocus.complete(node.key, el, panel.canInteract); }}
      role={role} tabIndex={node.key === tabKey ? 0 : -1} title={node.label} data-cascader-key={node.key}
      aria-checked={role === "menuitem" ? undefined : indeterminate ? "mixed" : checked}
      aria-disabled={node.disabled} aria-busy={panel.isPending(node.key) || undefined}
      aria-haspopup={node.isLeaf ? undefined : "menu"} aria-expanded={node.isLeaf ? undefined : expanded}
      aria-controls={expanded ? base + (level + 1) : undefined} className={["mp-cascader-option",
        (expanded || active === node.key) && "mp-cascader-option-active", checked && "mp-cascader-option-selected",
        indeterminate && "mp-cascader-option-indeterminate", node.disabled && "mp-cascader-option-disabled"].filter(Boolean).join(" ")}
      onKeyDown={event => keyDown(event, node)} onFocus={event => { if (event.target === event.currentTarget) setActive(node.key); }}
      onBlur={() => { pending.current = undefined; }}
      onMouseOver={event => {
        if (expandTrigger !== "hover" || node.disabled || !eventOriginatesWithin(event)) return;
        const previous = event.relatedTarget as Node | null;
        if (previous?.nodeType && event.currentTarget.contains(previous)) return;
        expand(node, event.currentTarget);
      }}
      onClick={event => {
        if (event.defaultPrevented || node.disabled || !ownsOptionClick(event.nativeEvent, event.currentTarget)) return;
        if (expandTrigger === "click" || node.isLeaf || checkStrictly) expand(node, event.currentTarget);
        if (node.isLeaf || checkStrictly) panel.select(node);
      }}>
      {multiple && <span className="mp-cascader-option-checkbox" onClick={event => event.stopPropagation()}>
        <FormFieldContext.Provider value={optionFieldContext}>
          <Checkbox editMode="direct" tabIndex={-1} uninjectGroupContext aria-label={node.label} checked={checked}
            indeterminate={indeterminate} disabled={node.disabled || node.selectionDisabled} onValueChange={() => panel.select(node)} />
        </FormFieldContext.Provider>
      </span>}
      <div className="mp-cascader-option-label"><span className="mp-cascader-option-label-content">{optionContent(node, customOption)}</span>
        {panel.isPending(node.key) ? <IconLoading aria-hidden="true" className="mp-cascader-option-loading-icon" /> :
          !node.isLeaf && <IconRight aria-hidden="true" className="mp-cascader-option-expand-icon" />}
      </div>
      {!multiple && checked && <span aria-hidden="true" className="mp-cascader-option-check"><IconCheck /></span>}
    </li>;
  }
  const columns = <div {...attrs} ref={rootRef} className={["mp-cascader-panel", className].filter(Boolean).join(" ")}>
    {panel.columns.map((column,level)=>{
      const menu = {
        id:base + level,
        role:"menu",
        className:["mp-cascader-list","mp-cascader-column-content",multiple && "mp-cascader-list-multiple",checkStrictly && "mp-cascader-list-strictly"].filter(Boolean).join(" "),
        "aria-label":column[0]?.parent?.path.map(item=>item.label).join(" / ") || t("select","Select"),
      };
      return <div key={column[0]?.parent?.key ?? level} className="mp-cascader-panel-column" hidden={stepNavigation && level !== levelShown}>
        {!column.length ? empty ?? <Empty /> : virtualListProps ?
          <div {...menu}><VirtualList options={virtualListProps} contentRole="presentation" data={column}
            ref={instance=>{if (instance) viewports.current.set(level,instance); else viewports.current.delete(level);}}
            renderItem={({item})=>renderOption(item,level)} /></div> :
          <ul {...menu}>{column.map(node=>renderOption(node,level))}</ul>}
      </div>;
    })}
  </div>;
  if (!stepNavigation) return columns;
  return <div className="mp-cascader-editor-panel">
    <nav className="mp-cascader-editor-panel__path" aria-label={t("pickerTitle")}>
      {panel.columns.map((column, level) => {
        const label = column.find(node => panel.expanded.has(node.key))?.label ?? t("pickerTitle");
        return <button key={level} type="button" className={level === levelShown ? "mp-cascader-editor-panel__step mp-cascader-editor-panel__step--active" : "mp-cascader-editor-panel__step"}
          aria-current={level === levelShown ? "step" : undefined} onClick={() => setRequestedLevel(level)}>
          <span className="mp-cascader-editor-panel__number">{level + 1}</span> {label}
        </button>;
      })}
    </nav>
    {columns}
  </div>;
}
