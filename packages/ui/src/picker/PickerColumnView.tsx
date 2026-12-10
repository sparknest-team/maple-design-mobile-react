import { IconCheck } from "@maple-design/icons-react/icon-check";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useImperativeHandle, useRef, type AriaAttributes } from "react";
import { bindWheel, type WheelSelectionSource } from "./wheel";
import { keyTarget, optionDisabled, optionText, optionValue, type PickerColumn, type PickerFieldNames, type PickerValue } from "./selection";

export interface ColumnHandle {
  moving(): boolean;
  reset(): void;
  stop(): number | undefined;
  takeLayoutTarget(): number | undefined;
}
interface ColumnViewProps {
  column: PickerColumn;
  id: string;
  label: string;
  disabled?: boolean;
  fieldNames?: PickerFieldNames;
  selectedValues?: readonly PickerValue[];
  optionHeight: number;
  center: number;
  describedBy?: string;
  invalid?: AriaAttributes["aria-invalid"];
  motionSource?: object;
  layoutSize?: object;
  readColumn?: () => PickerColumn | undefined;
  onSelect: (index: number, source: WheelSelectionSource | "keyboard") => void;
  onIdle?: () => void;
}
export const PickerColumnView = forwardRef<ColumnHandle, ColumnViewProps>(function PickerColumnView({column,id,label,disabled,fieldNames,selectedValues,optionHeight,center,
  describedBy,invalid,motionSource,layoutSize,readColumn,onSelect,onIdle}, ref) {
  const locked = disabled || column.options.every(option => optionDisabled(option,fieldNames));
  const list = useRef<HTMLDivElement>(null), scroller = useRef<HTMLDivElement>(null);
  const wheel = useRef<ReturnType<typeof bindWheel> | undefined>(undefined);
  const previousMotion = useRef<{
    motionSource?: object;
    layoutSize?: object;
    options: PickerColumn["options"];
    index: number;
    target: number;
  } | undefined>(undefined);
  const layoutTarget = useRef<number | undefined>(undefined);
  useImperativeHandle(ref, () => ({
    moving: () => wheel.current?.moving() ?? false,
    reset: () => wheel.current?.reset(),
    stop: () => wheel.current?.stop(),
    takeLayoutTarget() {
      const target = layoutTarget.current;
      layoutTarget.current = undefined;
      return target;
    },
  }), []);
  const callbacks = useRef({onSelect,onIdle});
  const { options, index } = column;
  useLayoutEffect(() => { callbacks.current = {onSelect,onIdle}; });
  useLayoutEffect(() => {
    const previous = previousMotion.current;
    previousMotion.current = undefined;
    if (locked || !list.current || !scroller.current || !(optionHeight > 0)) return;
    if (previous && previous.motionSource === motionSource && previous.layoutSize !== layoutSize &&
      previous.options === options && previous.index === index) {
      layoutTarget.current = previous.target;
    }
    const binding = bindWheel(list.current,scroller.current,{index,length:options.length,
      height:optionHeight,center,select: (next, source) => callbacks.current.onSelect(next, source),
      idle: () => callbacks.current.onIdle?.()});
    wheel.current = binding;
    return () => {
      const target = binding.pendingIndex();
      previousMotion.current = target === undefined ? undefined : { motionSource, layoutSize, options, index, target };
      binding.release();
      wheel.current = undefined;
      layoutTarget.current = undefined;
    };
  }, [locked,options,index,optionHeight,center,motionSource,layoutSize]);
  const active = column.options[column.index];
  const occurrences = new Map<PickerValue, number>();
  return <div ref={list} className="mp-picker__column" role="listbox" aria-label={label}
    aria-disabled={locked || undefined} tabIndex={locked ? -1 : 0} aria-describedby={describedBy} aria-invalid={invalid}
    aria-activedescendant={!locked && active && !optionDisabled(active,fieldNames) ? id+"-"+column.index : undefined}
    onKeyDown={event=>{
      if (disabled || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
        event.nativeEvent.isComposing || event.keyCode===229 || !["Home","End","ArrowUp","ArrowDown"].includes(event.key)) return;
      const current = readColumn ? readColumn() : column;
      if (!current || current.options.every(option => optionDisabled(option, fieldNames))) return;
      event.preventDefault(); event.stopPropagation();
      wheel.current?.reset();
      const next = keyTarget(current, event.key, fieldNames);
      if (next !== undefined && next !== current.index) onSelect(next, "keyboard");
      onIdle?.();
    }}>
    <div ref={scroller} className="mp-picker__scroller" style={{transform:`translateY(${center-column.index*optionHeight}px)`}}>
      {column.options.map((option,index)=>{
        const value = optionValue(option, fieldNames);
        const occurrence = occurrences.get(value) ?? 0;
        occurrences.set(value, occurrence + 1);
        const optionKey = typeof value + ":" + String(value) + ":" + occurrence;
        const off=optionDisabled(option,fieldNames), marked=selectedValues?.includes(value);
        return <div id={id+"-"+index} key={optionKey} role="option" aria-selected={index===column.index && !off}
          aria-disabled={off || undefined} style={{height:optionHeight}}
          className={["mp-picker__option",option.className,marked && "mp-picker__option--selected",off && "mp-picker__option--disabled"].filter(Boolean).join(" ")}
          onClick={()=>{ if (!locked && !off) wheel.current?.click(index); }}>
          <div className={["mp-picker__text",option.textClassName].filter(Boolean).join(" ")}>{optionText(option,fieldNames)}</div>
          {marked && !off && <IconCheck className="mp-picker__option-check" mp-picker-cover="" aria-hidden="true" />}
        </div>;
      })}
    </div>
  </div>;
});
