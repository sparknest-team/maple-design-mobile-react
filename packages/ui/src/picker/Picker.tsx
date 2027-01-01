"use client";
import { forwardRef, useContext, useId, useImperativeHandle, useMemo, useRef, useState } from "react";
import Button from "../button";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { Popup } from "../popup/Popup";
import { FormFieldContext, mergeDescription } from "../form/context";
import { fieldDefaults } from "../locale/defaults/field";
import { useI18n } from "../locale/runtime";
import { offsetPixels } from "../utils/offset-pixels";
import { PickerColumnView, type ColumnHandle } from "./PickerColumnView";
import { canConfirm, changeColumn, getPicked, optionValue, positionColumn, resolveColumns, type PickerColumn, type PickerValue } from "./selection";
import type { PickerInstance, PickerProps } from "./props";
import type { WheelSelectionSource } from "./wheel";

const noColumns = [] as const;

export const Picker = forwardRef<PickerInstance, PickerProps>(function Picker({value,defaultValue=[],columns=noColumns,title,fieldNames,toolbar=true,disabled,selectedValues,cascade,
  columnLabels,optionHeight=44,optionCount=6,columnsCount,confirmButtonText,cancelButtonText,confirmButtonTextColor,cancelButtonTextColor,
  dynamic,safeArea,open,defaultOpen=false,popupContainer,overlayClosable,escToClose,onOpenChange,onClickOverlay,onKeyEscape,
  onOpen,onOpened,onClose,onClosed,onChange,onConfirm,onCancel,renderTitle,renderConfirm,renderCancel,className,...attrs}, ref) {
  const [local,setLocal]=useState<readonly PickerValue[]>(defaultValue);
  const [localOpen,setLocalOpen]=useState(defaultOpen);
  const [node,setNode]=useState<HTMLDivElement|null>(null);
  const handles=useRef<(ColumnHandle|null)[]>([]);
  const identifier=useId(), {t}=useI18n(fieldDefaults), form=useContext(FormFieldContext);
  const shown=open??localOpen, active=!dynamic || shown;
  const selected=value??local;
  const binding = useMemo(() => ({ columns, selected, cascade, fieldNames, disabled, columnsCount }),
    [columns, selected, cascade, fieldNames, disabled, columnsCount]);
  const height=offsetPixels(optionHeight,node??undefined)||Number(optionHeight)||44;
  const count=offsetPixels(optionCount,node??undefined)||Number(optionCount)||6;
  const center=(count-1)*height/2;
  const layoutSize = useMemo(() => ({ height, count, columnsCount }), [height, count, columnsCount]);
  const motionSource = useMemo(() => ({ columns, value, fieldNames, cascade }), [columns, value, fieldNames, cascade]);
  const pendingSelection = useRef<{ layout: readonly PickerColumn[]; published: boolean } | undefined>(undefined);
  const staged = useRef<readonly PickerColumn[] | undefined>(undefined);
  const needsModelSeed = useRef(false);
  useLayoutEffect(() => () => { needsModelSeed.current = true; }, []);
  useLayoutEffect(() => () => {
    pendingSelection.current = undefined;
    staged.current = undefined;
  },
    [active, disabled, layoutSize, motionSource]);
  const [candidates, setCandidates] = useState<{
    columns: typeof columns;
    selected: typeof selected;
    layout: readonly PickerColumn[];
    cascade: typeof cascade;
    fieldNames: typeof fieldNames;
    disabled: typeof disabled;
    columnsCount: typeof columnsCount;
  }>();
  const currentCandidates = candidates && candidates.columns === columns && candidates.selected === selected &&
    candidates.cascade === cascade && candidates.fieldNames === fieldNames && candidates.disabled === disabled
    ? candidates : undefined;
  let layout: readonly PickerColumn[];
  if (currentCandidates) {
    if (currentCandidates.columnsCount === columnsCount) {
      layout = currentCandidates.layout;
    } else {
      const values = [...selected];
      currentCandidates.layout.forEach(({ options, index }, columnIndex) => {
        const option = options[index];
        if (option) values[columnIndex] = optionValue(option, fieldNames);
      });
      layout = resolveColumns(columns, values, binding).map((column, index) => {
        const retained = currentCandidates.layout[index];
        return retained?.options === column.options ? retained : column;
      });
      setCandidates({ ...binding, layout });
    }
  } else {
    layout = resolveColumns(columns, selected, binding);
    if (candidates) setCandidates(undefined);
  }
  useLayoutEffect(() => {
    if (pendingSelection.current?.published) pendingSelection.current = undefined;
  }, [selected, candidates]);
  useLayoutEffect(() => {
    let next = layout;
    for (let i = 0; i < layout.length; i++) {
      const target = handles.current[i]?.takeLayoutTarget();
      if (!needsModelSeed.current && target !== undefined && next[i]?.options === layout[i].options) {
        next = positionColumn(next, i, target, binding);
      }
    }
    if (next !== layout) setCandidates({ ...binding, layout: next });
  }, [layout, binding, layoutSize]);
  useLayoutEffect(() => {
    if (!needsModelSeed.current) return;
    if (candidates) setCandidates(undefined);
    else needsModelSeed.current = false;
  }, [candidates]);
  function readLayout() {
    return staged.current ?? pendingSelection.current?.layout ??
      (needsModelSeed.current ? resolveColumns(columns, selected, binding) : layout);
  }
  function resetDescendants(column: number) {
    for (let i = column + 1; i < handles.current.length; i++) {
      handles.current[i]?.reset();
    }
  }
  function select(column: number, index: number, source: WheelSelectionSource | "keyboard") {
    if (!active || disabled) return;
    const current = readLayout();
    const next = source === "touch"
      ? positionColumn(current, column, index, binding)
      : changeColumn(current, column, index, binding);
    if (next === current) return;
    needsModelSeed.current = false;
    if (cascade) resetDescendants(column);
    if (handles.current.some(handle => handle?.moving())) {
      staged.current = next;
      setCandidates({ ...binding, layout: next });
      return;
    }
    publish(next);
  }
  function publish(next: readonly PickerColumn[]) {
    staged.current = undefined;
    const picked=getPicked(next,fieldNames);
    // Nested input and imperative confirmation can run before React commits this selection.
    const proposal = { layout: next, published: false };
    pendingSelection.current = proposal;
    try {
      onChange?.(...picked);
    } catch (error) {
      if (pendingSelection.current === proposal) pendingSelection.current = undefined;
      throw error;
    }
    if (pendingSelection.current !== proposal) return;
    proposal.published = true;
    if (value === undefined) {
      setLocal([...picked[0]]);
      setCandidates(undefined);
    } else {
      setCandidates({ ...binding, layout: next });
    }
  }
  function flushStaged() {
    const next = staged.current;
    if (next && !handles.current.some(handle => handle?.moving())) publish(next);
  }
  function finish(confirm:boolean) {
    if(!active || (confirm && disabled))return;
    const layout = readLayout();
    staged.current = undefined;
    let next:readonly PickerColumn[]=layout;
    for (let i=0;i<layout.length;i++) {
      const index=handles.current[i]?.stop();
      if (index === undefined) continue;
      const positioned = positionColumn(next, i, index, binding);
      if (cascade && positioned !== next) {
        next = positioned;
        resetDescendants(i);
        break;
      }
      next = positioned;
    }
    if (next !== layout) {
      needsModelSeed.current = false;
      setCandidates({ ...binding, layout: next });
    }
    if(confirm && !canConfirm(next,fieldNames))return;
    (confirm?onConfirm:onCancel)?.(...getPicked(next,fieldNames));
  }
  const finishRef = useRef<typeof finish | null>(null);
  useLayoutEffect(() => {
    finishRef.current = finish;
    return () => { finishRef.current = null; };
  });
  useImperativeHandle(ref, () => ({
    confirm: () => finishRef.current?.(true),
    cancel: () => finishRef.current?.(false),
  }), []);
  const label=title??t("pickerTitle","Pick");
  const body=<div {...attrs} ref={setNode} className={["mp-picker",className].filter(Boolean).join(" ")}>
    {toolbar && <div className="mp-picker__toolbar">
      {renderCancel ? renderCancel() : <Button mp-picker-cover="" className="mp-picker__cancel-button" variant="text" textColor={cancelButtonTextColor} onClick={()=>finish(false)}>{cancelButtonText??t("pickerCancelButtonText","Cancel")}</Button>}
      {renderTitle ? renderTitle() : <div className="mp-picker__title">{label}</div>}
      {renderConfirm ? renderConfirm() : <Button mp-picker-cover="" className="mp-picker__confirm-button" variant="text" textColor={confirmButtonTextColor} disabled={disabled || !canConfirm(layout,fieldNames)} onClick={()=>finish(true)}>{confirmButtonText??t("pickerConfirmButtonText","Confirm")}</Button>}
    </div>}
    <div className="mp-picker__columns" style={{height:count*height}}>
      {layout.map((column,i)=><PickerColumnView key={i} ref={handle=>{ handles.current[i]=handle; }} column={column} id={identifier+"-"+i}
        label={columnLabels?.[i] ?? label+" "+(i+1)} disabled={disabled || !active} fieldNames={fieldNames} selectedValues={selectedValues}
        describedBy={mergeDescription(attrs["aria-describedby"],form.descriptionId)} invalid={form.status === "danger" ? true : attrs["aria-invalid"]}
        optionHeight={height} center={center} motionSource={motionSource} layoutSize={layoutSize}
        readColumn={()=>readLayout()[i]} onSelect={(index, source) => select(i, index, source)} onIdle={flushStaged} />)}
      <div className="mp-picker__picked" style={{top:center,height}}/><div className="mp-picker__mask" style={{backgroundSize:`100% ${center}px`}}/>
    </div>
  </div>;
  if(!dynamic)return body;
  return <Popup open={shown} placement="bottom" className="mp-picker__popup" mp-picker-cover="" popupContainer={popupContainer}
    aria-labelledby={attrs["aria-labelledby"]} aria-label={attrs["aria-label"] ?? label}
    onOpenChange={next=>{ if(open===undefined)setLocalOpen(next); onOpenChange?.(next); }} overlayClosable={overlayClosable} escToClose={escToClose}
    closeOnRouteChange safeAreaInsetBottom={safeArea} safeAreaInsetLeft={safeArea} safeAreaInsetRight={safeArea}
    onClickOverlay={onClickOverlay} onKeyEscape={onKeyEscape} onOpen={onOpen} onOpened={onOpened} onClose={onClose} onClosed={onClosed}>{body}</Popup>;
});
