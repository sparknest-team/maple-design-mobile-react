"use client";
import { IconChevronDown } from "@maple-design/icons-react/icon-chevron-down";
import { Icon } from "../icon/Icon";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { createContext, forwardRef, useCallback, useContext, useId, useImperativeHandle, useRef, useState, type HTMLAttributes, type ReactNode } from "react";

export type CollapseName = string | number;
export type CollapseActiveNames = CollapseName[];
export type CollapseExpandIconPosition = "left" | "right";
export interface CollapseToggleAllOptions { expand: boolean | "inverse"; skipDisabled?: boolean }
export interface CollapseInstance { toggleAll(options: CollapseToggleAllOptions): void }
export type CollapseItemInstance = HTMLDivElement;
export interface CollapseExpandIconSlotProps { expanded: boolean; disabled: boolean; position: CollapseExpandIconPosition }
export interface CollapseSlots { children?: ReactNode; expandIcon?: (state: CollapseExpandIconSlotProps) => ReactNode }
export interface CollapseItemSlots extends CollapseSlots { title?: ReactNode; extra?: ReactNode }
export interface CollapseProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">, CollapseSlots {
  value?: CollapseActiveNames; defaultValue?: CollapseActiveNames; accordion?: boolean;
  showExpandIcon?: boolean; expandIconPosition?: CollapseExpandIconPosition;
  bordered?: boolean; divider?: boolean; offset?: boolean; destroyOnHide?: boolean; flush?: boolean;
  onValueChange?: (names: CollapseActiveNames) => void;
  onChange?: (names: CollapseActiveNames, event: Event) => void;
}
export interface CollapseItemProps extends Omit<HTMLAttributes<HTMLDivElement>, "title">, CollapseItemSlots {
  name: CollapseName; headingLevel?: 1|2|3|4|5|6; region?: boolean;
  disabled?: boolean; showExpandIcon?: boolean; destroyOnHide?: boolean; flush?: boolean;
}
function isHeadingLevel(value: unknown): value is NonNullable<CollapseItemProps["headingLevel"]> {
  return typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 6;
}

export const collapseProps = {value: Array, defaultValue: {type: Array, default: () => []}, accordion: Boolean,
  showExpandIcon: {type: Boolean, default: undefined}, expandIconPosition: {type: String, default: "left", validator: (value: unknown) => value === "left" || value === "right"},
  bordered: {type: Boolean, default: true}, divider: {type: Boolean, default: true}, offset: Boolean, destroyOnHide: Boolean, flush: Boolean} as const;
export const collapseItemProps = {name: {type: [String, Number], required: true}, title: String, headingLevel: {type: Number, validator: isHeadingLevel},
  region: {type: Boolean, default: true}, disabled: Boolean, showExpandIcon: {type: Boolean, default: true}, destroyOnHide: Boolean, flush: {type: Boolean, default: undefined}} as const;
const base = "mp-collapse", item = base + "-item";
interface Group extends Pick<CollapseProps, "showExpandIcon" | "destroyOnHide" | "expandIcon" | "flush"> {
  names: CollapseActiveNames; position: CollapseExpandIconPosition;
  toggle(name: CollapseName, event: Event): void;
  register(name: CollapseName, disabled: () => boolean): () => void;
}
const Context = createContext<Group | null>(null);
const Root = forwardRef<CollapseInstance, CollapseProps>(function Collapse({
  value, defaultValue = [], accordion, showExpandIcon, expandIconPosition = "left", bordered = true, divider = true,
  offset, destroyOnHide, flush, expandIcon, onValueChange, onChange, className, children, ...attrs
}, ref) {
  const [internal, setInternal] = useState(() => [...defaultValue]);
  const controlled = value != null;
  const names = accordion ? (value ?? internal).slice(0,1) : value ?? internal;
  const items = useRef(new Map<CollapseName, () => boolean>());
  const register = useCallback((name: CollapseName, disabled: () => boolean) => {
    const registry = items.current;
    if (!registry.has(name)) registry.set(name, disabled);
    return () => { if (registry.get(name) === disabled) registry.delete(name); };
  }, []);
  const current = useRef<{
    accordion: boolean | undefined;
    controlled: boolean;
    names: CollapseActiveNames;
    onValueChange: CollapseProps["onValueChange"];
    onChange: CollapseProps["onChange"];
  } | null>(null);
  useLayoutEffect(() => {
    current.current = {accordion, controlled, names, onValueChange, onChange};
    return () => { current.current = null; };
  }, [accordion, controlled, names, onValueChange, onChange]);
  const change = useCallback((next: CollapseActiveNames, event: Event) => {
    const state = current.current;
    if (!state) return;
    // The callback can issue another command before React renders the update.
    if (!state.controlled) state.names = next;
    setInternal(next);
    state.onValueChange?.(next);
    state.onChange?.(next, event);
  }, []);
  useImperativeHandle(ref, () => ({toggleAll({expand, skipDisabled}) {
    const state = current.current;
    if (!state || state.accordion) return;
    const next = Array.from(items.current).filter(([name, disabled]) => {
      const expanded = state.names.includes(name);
      if (skipDisabled && disabled()) return expanded;
      return expand === "inverse" ? !expanded : expand;
    }).map(([name]) => name);
    change(next, new Event("change"));
  }}), [change]);
  const toggle = useCallback((name: CollapseName, event: Event) => {
    const state = current.current;
    if (!state) return;
    const expanded = state.names.includes(name);
    if (state.accordion) change(expanded ? [] : [name], event);
    else change(expanded ? state.names.filter(n => n !== name) : [...state.names, name], event);
  }, [change]);
  return <Context.Provider value={{names, toggle, register, position: expandIconPosition, expandIcon, showExpandIcon, destroyOnHide, flush}}>
    <div {...attrs} className={[base,!bordered && base+"--borderless",!divider && base+"--no-divider",offset && base+"--offset",flush && base+"--flush",className].filter(Boolean).join(" ")}>{children}</div>
  </Context.Provider>;
});

function Panel({expanded, destroy, children, ...attrs}: HTMLAttributes<HTMLDivElement> & {expanded: boolean; destroy: boolean}) {
  const node = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(expanded);
  const last = useRef(expanded);
  const interruptedHeight = useRef<number | null>(null);
  useLayoutEffect(() => {
    const panel = node.current;
    if (!panel) return;
    if (last.current === expanded) {
      if (interruptedHeight.current !== null) {
        interruptedHeight.current = null;
        setVisible(expanded);
      }
      return;
    }
    last.current = expanded;
    const window = panel.ownerDocument.defaultView;
    const style = window?.getComputedStyle(panel);
    const duration = style?.getPropertyValue("--mp-collapse-motion-duration").trim() || "0s";
    const ms = parseFloat(duration) * (duration.endsWith("ms") ? 1 : 1000);
    const start = interruptedHeight.current ?? (expanded ? 0 : panel.scrollHeight);
    interruptedHeight.current = null;
    if (!panel.animate || !ms || window?.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setVisible(expanded);
      return;
    }
    setVisible(true);
    const animation = panel.animate([{height:start+"px"},{height:(expanded ? panel.scrollHeight : 0)+"px"}], {
      duration: ms, easing: style?.getPropertyValue("--mp-collapse-motion-easing").trim() || "ease", fill: "both"
    });
    let running = true;
    animation.onfinish = () => { running = false; setVisible(expanded); animation.cancel(); };
    return () => {
      if (running) interruptedHeight.current = panel.getBoundingClientRect().height;
      animation.onfinish = null;
      animation.cancel();
    };
  }, [expanded]);
  return <div ref={node} {...attrs} className={item+"__content"} hidden={!expanded && !visible}>
    {(!destroy || expanded || visible) && <div className={item+"__content-box"}>{children}</div>}
  </div>;
}
const CollapseItemControl = forwardRef<CollapseItemInstance, CollapseItemProps>(function CollapseItem({
  name, headingLevel, title, extra, region = true, disabled = false, showExpandIcon = true, destroyOnHide = false, flush,
  expandIcon, className, children, ...attrs
}, ref) {
  const group = useContext(Context), currentDisabled = useRef(disabled);
  useLayoutEffect(() => { currentDisabled.current = disabled; }, [disabled]);
  const register = group?.register;
  useLayoutEffect(() => register?.(name, () => currentDisabled.current), [register, name]);
  const expanded = group?.names.includes(name) ?? false, position = group?.position ?? "left";
  const id = item+"-"+useId(), header = id+"-header", panel = id+"-panel";
  const heading = isHeadingLevel(headingLevel) ? headingLevel : undefined;
  const renderIcon = expandIcon ?? group?.expandIcon;
  const icon = (group?.showExpandIcon ?? showExpandIcon) && <div className={item+"__expand-icon-wrap"}>
    {renderIcon ? renderIcon({expanded, position, disabled}) : <Icon className={item+"__expand-icon"} aria-hidden="true"><IconChevronDown /></Icon>}
  </div>;
  const mergedFlush = flush ?? group?.flush ?? false;
  return <div {...attrs} ref={ref} className={[item,expanded && item+"--active",disabled && item+"--disabled",mergedFlush && item+"--flush",className].filter(Boolean).join(" ")}>
    <div className={item+"__header "+item+"__header--icon-"+position} onClick={e => {
      if (!disabled && e.nativeEvent.composedPath().includes(e.currentTarget)) group?.toggle(name,e.nativeEvent);
    }}>
      <div className={item+"__header-heading"} role={heading ? "heading" : undefined} aria-level={heading}>
        <div id={header} className={item+"__header-button"} role="button" tabIndex={disabled ? -1 : 0}
          aria-expanded={expanded} aria-disabled={disabled} aria-controls={panel} onKeyDown={e => {
            if (e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== " ")) return;
            e.preventDefault();
            if (!disabled) group?.toggle(name,e.nativeEvent);
          }}>
          {position === "left" && icon}
          {title != null && <div className={item+"__header-title"}>{title}</div>}
          {position === "right" && icon}
        </div>
      </div>
      {extra != null && <div className={item+"__header-extra"} onClick={e => {
        if (e.nativeEvent.composedPath().includes(e.currentTarget)) e.stopPropagation();
      }}>{extra}</div>}
    </div>
    <Panel id={panel} expanded={expanded} destroy={Boolean(group?.destroyOnHide || destroyOnHide)} role={region ? "region" : undefined} aria-labelledby={region ? header : undefined}>{children}</Panel>
  </div>;
});
export const CollapseItem = withPropsDefaults<CollapseItemProps, CollapseItemInstance>(
  CollapseItemControl, collapseItemProps,
);
export const Collapse = Object.assign(
  withPropsDefaults<CollapseProps, CollapseInstance>(Root, collapseProps),
  { Item: CollapseItem },
);
