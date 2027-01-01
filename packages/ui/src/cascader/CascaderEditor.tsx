"use client";
import { FieldDecorator } from "../field-decorator";
import { FieldClearButton } from "../_components/FieldClearButton";
import { useSearchComposition } from "../_utils/use-search-composition";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useId, useRef, useState, type KeyboardEvent, type Ref } from "react";
import type { ListVirtualListProps } from "../list/VirtualList";
import Loading from "../loading";
import Empty from "../empty";
import { fieldDefaults } from "../locale/defaults/field";
import { useI18n } from "../locale/runtime";
import { optionContent, ownsOptionClick, PanelColumns, type CascaderPanelProps } from "./CascaderPanel";
import type { CascaderOption, CascaderOptionInfo } from "./options";
import { usePanelSelection, type useCascaderOptions } from "./use-panel";

export interface CascaderSearchProps {
  virtualListProps?: ListVirtualListProps<CascaderOptionInfo>;
  filterable?: boolean;
  inputValue?: string;
  defaultInputValue?: string;
  onInputValueChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  searchDelay?: number;
  searchBlocked?: boolean;
  caseSensitive?: boolean;
  filterOption?: (query: string, option: CascaderOption) => boolean;
  searchFields?: readonly ("label" | "value")[];
  searchOptionOnlyLabel?: boolean;
  formatLabel?: (path: CascaderOption[]) => string;
}

export function CascaderEditor(props: CascaderPanelProps & CascaderSearchProps & { activateOptionRef?: Ref<(origin: HTMLElement) => boolean>; model: ReturnType<typeof useCascaderOptions>; directQuery?: string; directListId?: string; directActive?: string; canInteract?: () => boolean; readValue?: () => CascaderPanelProps["value"]; syncQuery?: (query: string) => void; remote?: boolean; loading?: boolean; onPendingChange?: (value: boolean) => void; cancelSearch?: () => void }) {
  const panel = usePanelSelection(props, props.model, { showSelectionOnOpen: true, readValue: props.readValue, canInteract: props.canInteract });
  const cancelPending = props.model.lazy.cancelPending;
  useLayoutEffect(() => cancelPending, [cancelPending]);
  const { t } = useI18n(fieldDefaults);
  const [input, setInput] = useState(props.defaultInputValue ?? "");
  const query = props.directQuery ?? props.inputValue ?? input;
  const initialQuery = useRef(query);
  const syncQuery = useRef(props.syncQuery);
  useLayoutEffect(() => { syncQuery.current?.(initialQuery.current); }, []);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const onPendingChange = props.onPendingChange;
  const search = useRef(props.onSearch);
  const id = useId();
  const searchable = props.directQuery !== undefined ? !!(props.filterable ?? props.multiple) : props.filterable || props.multiple;
  useLayoutEffect(() => { search.current = props.onSearch; }, [props.onSearch]);
  useLayoutEffect(() => () => {
    clearTimeout(timer.current);
    timer.current = undefined;
    onPendingChange?.(false);
  }, [searchable, props.remote, onPendingChange]);
  function change(next: string) {
    if (query === next) return;
    setInput(next);
    clearTimeout(timer.current);
    const scheduled = (props.filterable ?? props.multiple) ? setTimeout(() => {
      timer.current = undefined;
      onPendingChange?.(false);
      search.current?.(next);
    }, props.searchDelay ?? 500) : undefined;
    timer.current = scheduled;
    props.onInputValueChange?.(next);
    if (props.remote && scheduled !== undefined && timer.current === scheduled) {
      onPendingChange?.(true);
      props.cancelSearch?.();
    }
  }
  const composition = useSearchComposition(query, !searchable || !!props.searchBlocked, change);
  function matches(node: CascaderOptionInfo) {
    if (!props.checkStrictly && !node.isLeaf) return false;
    if (props.filterOption) return props.filterOption(query, node.raw);
    if (props.remote) return true;
    const normalize = (value: string) => props.caseSensitive ? value : value.toLocaleLowerCase();
    return (props.checkStrictly ? [node] : node.path).some(part =>
      (props.searchFields ?? ["label"]).some(field => normalize(String(part[field] ?? "")).includes(normalize(query))));
  }
  const results = searchable && query ? [...panel.tree.byKey.values()].filter(matches) : undefined;
  const searchInput = useRef<HTMLInputElement>(null);
  const resultList = useRef<HTMLDivElement>(null);
  const focusedResult = useRef<{ element: HTMLElement; disabled: boolean } | null>(null);
  const [activeKey, setActiveKey] = useState<string>();
  const enabled = results?.filter(node => !node.disabled) ?? [];
  const tabKey = enabled.find(node => node.key === activeKey)?.key ??
    enabled.find(node => panel.status(node).checked)?.key ?? enabled[0]?.key ??
    results?.find(node => node.key === activeKey)?.key ?? results?.[0]?.key;
  function controls() {
    return Array.from(resultList.current?.querySelectorAll<HTMLElement>('[data-result-key]:not(:disabled):not([aria-disabled="true"])') ?? []);
  }
  useLayoutEffect(() => {
    const focused = focusedResult.current;
    if (!focused) return;
    const previous = focused.element;
    if (previous.isConnected) {
      const disabled = previous.matches(':disabled, [aria-disabled="true"]');
      const becameDisabled = disabled && !focused.disabled;
      focused.disabled = disabled;
      if (!becameDisabled) return;
    }
    focusedResult.current = null;
    const input = searchInput.current;
    if (!input) return;
    const doc = input.ownerDocument;
    let root = input.getRootNode() as Document | ShadowRoot;
    let host: Element | undefined;
    while (true) {
      const active = root.activeElement;
      if (active && active !== previous && active !== host && active !== doc.body && active !== doc.documentElement) return;
      if (!("host" in root)) break;
      host = root.host;
      root = host.getRootNode() as Document | ShadowRoot;
    }
    (controls()[0] ?? input).focus();
  });
  function navigate(event: KeyboardEvent<HTMLElement>) {
    if (props.canInteract?.() === false || composition.composing.current || event.defaultPrevented || event.nativeEvent.isComposing || event.keyCode === 229 ||
        event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    const fromInput = event.target === searchInput.current;
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    if (fromInput && props.multiple && event.key !== "ArrowDown") return;
    if (!fromInput && props.multiple) return;
    const items = controls();
    const index = items.indexOf(event.target as HTMLElement);
    if (!items.length || (!fromInput && index < 0)) return;
    event.preventDefault();
    const next = index < 0 ? 0 : (index + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
    items[next].focus();
  }
  const label = t("fieldPresentation.search");
  return <div id={props.id} onKeyDown={navigate}>
    {searchable && props.directQuery === undefined && (
      <FieldDecorator className="mp-input" variant="outline" hint={false}
        placeholder={label} value={composition.inputProps.value} disabled={props.searchBlocked}
        suffix={query && !props.searchBlocked && <FieldClearButton
          label={t("fieldPresentation.clearSearch", t("common.clear") + " " + label)} onClear={() => {
            if (composition.composing.current || props.canInteract?.() === false) return;
            change("");
            searchInput.current?.focus();
          }} />}>
        <input ref={searchInput} className="mp-input__inner" role="searchbox" aria-label={label}
          placeholder={label} aria-controls={id} disabled={props.searchBlocked} {...composition.inputProps} />
      </FieldDecorator>
    )}
    {props.loading ? <div id={id} aria-busy="true"><Loading /></div> : results ? <div ref={resultList} onFocus={event => {
      const key = event.target.dataset.resultKey;
      if (key) {
        focusedResult.current = { element: event.target, disabled: event.target.matches(':disabled, [aria-disabled="true"]') };
        setActiveKey(key);
      }
    }} onBlur={event => {
      if (event.relatedTarget) focusedResult.current = null;
    }} id={props.directListId ?? id} role={props.directListId ? "listbox" : props.multiple ? "group" : "menu"} aria-label={label} className="mp-cascader-search-panel">
      {results.length === 0 && (props.empty ?? <Empty />)}
      {results.map(node => {
        const checked = panel.status(node).checked;
        const text = props.searchOptionOnlyLabel ? node.label :
          props.formatLabel?.(node.path.map(part => part.raw)) ?? node.path.map(part => part.label).join(" / ");
        const content = props.searchOptionOnlyLabel ? optionContent(node, props.renderOption) : text;
        if (props.multiple) {
          const labelId = id + "-label-" + encodeURIComponent(node.key);
          return <div key={node.key} className="mp-cascader-search-option" onClick={event => {
            if (!node.disabled && !event.defaultPrevented && ownsOptionClick(event.nativeEvent, event.currentTarget)) panel.select(node);
          }}>
            <input data-result-key={node.key} type="checkbox" checked={checked} disabled={node.disabled}
              aria-label={text} aria-labelledby={labelId} onChange={() => panel.select(node)} />
            <span id={labelId}>{content}</span>
          </div>;
        }
        const direct = !!props.directListId;
        return <div key={node.key} id={direct ? props.directListId + "-" + encodeURIComponent(node.key) : undefined}
          role={direct ? "option" : "menuitemradio"} data-result-key={node.key} title={text}
          tabIndex={!direct && node.key === tabKey ? 0 : -1} aria-disabled={node.disabled}
          aria-checked={direct ? undefined : checked} aria-selected={direct ? checked : undefined}
          className={direct && node.key === props.directActive ? "mp-cascader-search-option mp-cascader-option-active" : "mp-cascader-search-option"}
          onMouseDown={event => {
            if (direct && ownsOptionClick(event.nativeEvent, event.currentTarget)) event.preventDefault();
          }}
          onClick={event => {
            if (!node.disabled && !event.defaultPrevented && ownsOptionClick(event.nativeEvent, event.currentTarget)) panel.select(node);
          }}
          onKeyDown={event => {
            if (direct || event.defaultPrevented || event.target !== event.currentTarget || event.nativeEvent.isComposing ||
                event.keyCode === 229 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              if (!node.disabled) panel.select(node);
            }
          }}>
          {direct ? content : <span className="mp-cascader-option-label"><span className="mp-cascader-option-label-content">{content}</span></span>}
        </div>;
      })}
    </div> : <PanelColumns stepNavigation={props.directQuery === undefined} virtualListProps={props.virtualListProps} panel={panel} id={id} multiple={props.multiple} checkStrictly={props.checkStrictly}
      activateOptionRef={props.activateOptionRef}
      loadMore={props.loadMore} expandTrigger={props.expandTrigger} renderOption={props.renderOption} empty={props.empty} />}
  </div>;
}
