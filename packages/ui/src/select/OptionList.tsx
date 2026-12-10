import { eventOriginatesWithin } from "../_utils/event-origin";
import { useId, useMemo, useRef, type ReactNode, type TouchEvent } from "react";
import { IconCheck } from "@maple-design/icons-react/icon-check";
import { optionDecoration } from "./options";
import type { OptionEntry, OptionInfo, SelectOptionData } from "./options";

export interface OptionListProps {
  id: string;
  entries: OptionEntry[];
  multiple?: boolean;
  ariaSelectActive?: boolean;
  selected: ReadonlySet<string>;
  activeKey?: string;
  onActive(key?: string): void;
  onChoose(option: OptionInfo, event: Event): void;
  renderOptionInfo?: (option: OptionInfo) => ReactNode;
  renderOption?: (option: SelectOptionData) => ReactNode;
}

export const optionId = (listId: string, key: string) => listId + "-option-" + encodeURIComponent(key);

function OptionRow({item, list, id}: {item:OptionInfo; list:OptionListProps; id:string}) {
  const tap = useRef<{id:number; x:number; y:number; time:number} | undefined>(undefined);
  const selected = list.selected.has(item.key);
  const active = list.activeKey === item.key;
  const base = "mp-select-option";
  const decoration = item.raw[optionDecoration];
  function check(event: TouchEvent<HTMLElement>) {
    const point = event.changedTouches[0], start = tap.current;
    if (!point || !start || start.id !== point.identifier || Math.hypot(point.clientX-start.x,point.clientY-start.y) > 8)
      tap.current = undefined;
  }
  return <li id={id} role="option" aria-selected={list.ariaSelectActive ? active : selected} aria-disabled={item.disabled}
    className={[base, decoration?.suffix != null && base+"-has-suffix", item.disabled && base+"-disabled", selected && base+"-selected", active && base+"-active", list.multiple && base+"-multiple"].filter(Boolean).join(" ")}
    onClick={event => { if (eventOriginatesWithin(event) && !item.disabled && !event.defaultPrevented) list.onChoose(item,event.nativeEvent); }}
    onPointerEnter={event => { if (eventOriginatesWithin(event) && !item.disabled && event.pointerType !== "touch") list.onActive(item.key); }}
    onPointerLeave={event => { if (eventOriginatesWithin(event) && !item.disabled && event.pointerType !== "touch") list.onActive(); }}
    onTouchStart={event => {
      if (!eventOriginatesWithin(event)) return;
      const point = event.touches[0];
      tap.current = !item.disabled && event.touches.length === 1 ? {id:point.identifier, x:point.clientX, y:point.clientY, time:event.timeStamp} : undefined;
    }}
    onTouchMove={event => { if (eventOriginatesWithin(event)) check(event); }}
    onTouchCancel={event => { if (eventOriginatesWithin(event)) tap.current = undefined; }}
    onPointerCancel={event => { if (eventOriginatesWithin(event)) tap.current = undefined; }}
    onTouchEnd={event => {
      if (!eventOriginatesWithin(event)) return;
      check(event);
      const start = tap.current;
      tap.current = undefined;
      const target = event.target as HTMLElement;
      if (!start || item.disabled || event.touches.length || event.timeStamp - start.time > 500 || !event.cancelable ||
        event.defaultPrevented || typeof target.click !== "function" || target.closest('button,a,input,select,textarea,[contenteditable=true],[role=button]')) return;
      event.preventDefault();
      target.click();
    }}>
    {decoration?.icon != null && <span className={base+"-icon"}>{decoration.icon}</span>}
    <span className={base+"-content"}>{list.renderOptionInfo ? list.renderOptionInfo(item) : list.renderOption ? list.renderOption(item.raw) : item.render ? item.render(selected) : item.label}</span>
    {decoration?.suffix != null && <span className={base+"-suffix"}>{decoration.suffix}</span>}
    {selected && <span aria-hidden="true" className={base+"-check"}><IconCheck /></span>}
  </li>;
}

function Group({label, children}: {label:ReactNode; children:ReactNode}) {
  const id = useId();
  return <li role="group" aria-labelledby={id} className="mp-select-group">
    <div id={id} role="presentation" className="mp-select-group-title">{label}</div>
    <ul role="presentation" className="mp-select-group-options">{children}</ul>
  </li>;
}

export function useOptionRows(list: OptionListProps) {
  const ids = useMemo(() => {
    const result = new Map<OptionEntry,string>();
    const seen = new Map<string,number>();
    function visit(entries:OptionEntry[],path:string) {
      entries.forEach((entry,index) => {
        if ("options" in entry) {
          const group = path + "/" + index;
          result.set(entry,group);
          visit(entry.options,group);
        } else {
          const occurrence = seen.get(entry.key) ?? 0;
          seen.set(entry.key,occurrence+1);
          result.set(entry,optionId(list.id,entry.key) + (occurrence ? "-duplicate-"+occurrence : ""));
        }
      });
    }
    visit(list.entries,"group");
    return result;
  },[list.entries,list.id]);
  function render(entry:OptionEntry):ReactNode {
    const id = ids.get(entry)!;
    if ("options" in entry) return <Group key={id} label={entry.renderLabel ? entry.renderLabel() : entry.label}>{entry.options.map(render)}</Group>;
    return <OptionRow key={id} id={id} item={entry} list={list}/>;
  }
  return {ids,render};
}

export function OptionList(props: OptionListProps) {
  const rows = useOptionRows(props);
  return <ul role="listbox" id={props.id} className="mp-select-dropdown-list" aria-multiselectable={props.multiple}>
    {props.entries.map(rows.render)}
  </ul>;
}
