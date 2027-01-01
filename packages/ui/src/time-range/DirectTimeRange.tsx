"use client";
import { useDirectTimeClear } from "../time/use-direct-time-clear";
import { resolveTimeEmptyValue } from "../time/empty-value";
import { handleTimeFieldKey } from "../time/field-keyboard";
import { isFieldBodyClick } from "../_components/picker-field/open-trigger";
import { popupPresentation } from "../time/presentation-props";
import { splitDirectPickerAttributes, type InputFormAttributes } from "../_utils/input-form-attributes";
import { forwardRef, Fragment, useContext, useId, useImperativeHandle, useRef, useState, type HTMLAttributes, type KeyboardEvent } from "react";
import { InputGroupContext } from "../input/context";
import { InputFeedback } from "../input/InputFeedback";
import { InternalTrigger } from "../trigger/Trigger";
import { FieldDecorator } from "../_components/FieldDecorator";
import { FieldClearButton } from "../_components/FieldClearButton";
import { temporalDefaults } from "../locale/defaults/temporal";
import { useI18n } from "../locale/runtime";
import { mergeDescription, useRangeFieldLabel, type FieldState } from "../form/context";
import { getTimeCommitValue } from "../time/time-commit";
import { formatTimeValue, parseTimeValue, toClockValue } from "../time/time-value";
import type { TimeInstance } from "../time/Time";
import { HostedTimePanel } from "../time/TimePicker";
import { TimeRangePicker, type TimeRangePickerProps } from "./TimeRangePicker";
import type { TimeRangeProps } from "./TimeRange";
import type { TimeRangeModelValue } from "./range-value";
import { TimeOpenTrigger } from "../time/TimeOpenTrigger";
import { RangeEndpointContext } from "./active-endpoint";
import { useTimeFieldConfirmation } from "../time/use-time-field-confirmation";
import { useDirectPickerOpen } from "../_components/picker-field/use-direct-picker-open";
import { isTimeRangeNextDay } from "./picker-utils";

interface DirectProps extends Pick<TimeRangeProps,"open"|"defaultOpen"|"onOpenChange"|"popupContainer"|"popupProps"|"openTriggerTarget"|
  "renderSelected"|"renderSeparator"|"renderSuffixIcon"|"inputEditable"|"disabled"|"readOnly"|"clearable"|"emptyValue"|"onClear"|"disableConfirm"|"onConfirm"> {
  decoration: Pick<TimeRangeProps,"size"|"variant"|"status"|"hint"|"loading"|"loadingMode"|"prefix"|"suffix"|"renderClearIcon">;
  value: TimeRangeModelValue;
  publish(next: TimeRangeModelValue): void;
  controlId: string;
  formAttributes: InputFormAttributes;
  rootAttrs: HTMLAttributes<HTMLDivElement>;
  panelProps: TimeRangePickerProps;
  settings: FieldState;
  separator: string;
  placeholders: string[];
  labels: string[];
  name?: string;
  labelId?: string;
  description?: string;
}
export const DirectTimeRange = forwardRef<TimeInstance, DirectProps>(function DirectTimeRange(props, ref) {
  const {value,settings,panelProps,decoration}=props;
  const group = useContext(InputGroupContext);
  const { input: native, root: rootAttrs } = splitDirectPickerAttributes({ ...props.formAttributes, ...props.rootAttrs });
  const resolvedStatus = decoration.status ?? group?.status ?? settings.status;
  const rangeLabel = useRangeFieldLabel(props.controlId);
  const groupLabel = props.renderSelected ? undefined : rangeLabel;
  const labelEndpoints = groupLabel && settings.labelTarget && props.name == null && props.labelId == null;
  const {t}=useI18n(temporalDefaults);
  const disabled=props.disabled ?? group?.disabled ?? settings.disabled ?? false;
  const readOnly=props.readOnly ?? group?.readOnly ?? settings.readOnly ?? false;
  const blocked=disabled || readOnly;
  const { open, setOpen, setReference, disabledByFieldset, canInteract } = useDirectPickerOpen(
    props.open, props.defaultOpen, blocked, props.onOpenChange,
  );
  const editable=!!props.inputEditable && !blocked && !disabledByFieldset;
  const [active,setActive]=useState(0);
  const [wasOpen,setWasOpen]=useState(open);
  if (wasOpen !== open) {
    setWasOpen(open);
    if (!open) setActive(0);
  }
  const [focused,setFocused]=useState(false);
  const inputs=useRef<(HTMLInputElement|null)[]>([]);
  const [composing,setComposing]=useState(false);
  const popupId=useId();
  const texts=[0,1].map(i=>formatTimeValue(value?.[i],panelProps) ?? "");
  const endHintId = panelProps.showNextDay && isTimeRangeNextDay(
    toClockValue(value?.[0], panelProps), toClockValue(value?.[1], panelProps),
  ) ? props.controlId + "-next-day" : undefined;
  const confirmation = useTimeFieldConfirmation(open, texts);
  const [draft,setDraft]=useState<string[]>();
  const revision=JSON.stringify([texts,editable]);
  const [previous,setPrevious]=useState(revision);
  if (previous!==revision) {setPrevious(revision);setDraft(undefined);setComposing(false);}
  useImperativeHandle(ref,()=>({
    focus:(index=0)=>inputs.current[index]?.focus(),
    blur:()=>{inputs.current.forEach(el=>el?.blur());setOpen(false);},
  }));
  const clearDirect = useDirectTimeClear<TimeRangeModelValue>({
    value,
    canClear: () => !!props.clearable && texts.some(Boolean) && canInteract(),
    resolve: () => resolveTimeEmptyValue(props.emptyValue, undefined),
    apply(next) {
      setDraft(undefined);
      props.publish(next);
      setOpen(false);
      props.onClear?.();
      settings.notify?.("clear");
    },
  });
  function submit(next:string[], returnFocus:boolean, close=true) {
    if (!canInteract() || (returnFocus && !confirmation.confirm(next))) return;
    if (texts.some((v,i)=>v!==next[i])) props.publish(next);
    props.onConfirm?.(next,next.map(v=>parseTimeValue(v,panelProps)!.toDate()));
    if (close) setOpen(false);
    if (returnFocus) inputs.current[active]?.focus();
  }
  function finishText(close=true) {
    if (!draft || !editable || composing || !canInteract()) return;
    const output=getTimeCommitValue(draft,panelProps,true);
    setDraft(undefined);
    if (Array.isArray(output)) submit(output,false,close);
  }
  function openFromField() {
    finishText(false);
    setOpen(true);
  }
  function handleKey(event: KeyboardEvent<HTMLInputElement>, endpoint: number) {
    const handler = event.type === "keyup" ? native.onKeyUp : native.onKeyDown;
    handler?.(event);
    handleTimeFieldKey(event, {
      open, blocked, composing, editable,
      openPanel: () => { setActive(endpoint); openFromField(); },
      closePanel: () => setOpen(false),
      cancel: () => { setDraft(undefined); setOpen(false); },
      commitDraft: draft ? finishText : undefined,
    });
  }
  const panel=open && <div id={popupId} role="dialog" aria-label={props.labels.join(" / ")} className="mp-time-range__panel">
    <HostedTimePanel.Provider value={canInteract}>
      <RangeEndpointContext.Provider value={{index:active,setIndex:setActive}}>
        <TimeRangePicker {...panelProps} value={value ?? undefined} disableConfirm={props.disableConfirm}
          onSelect={(next, dates) => { confirmation.select(); panelProps.onSelect?.(next, dates); }}
          onConfirm={next=>{setDraft(undefined);submit(next,true);}}/>
      </RangeEndpointContext.Provider>
    </HostedTimePanel.Provider>
  </div>;
  return <InternalTrigger {...popupPresentation(props.popupProps)} open={open} trigger="manual" preventFocus disabled={blocked || disabledByFieldset} onOpenChange={setOpen}
    popupOffset={4} closeOnClickReference={false} unmountOnClose fitPopupHeight=".mp-time-range__panel"
    popupClass={["mp-time-field-popover", props.popupProps?.popupClass]}
    popupContainer={props.popupContainer ?? props.popupProps?.popupContainer} placement={props.popupProps?.placement ?? "bottom-start"} content={panel}>
    <div {...rootAttrs} ref={setReference} role={groupLabel ? undefined : "group"} aria-label={props.name} aria-labelledby={props.labelId}
      data-form-composite={settings.hasOuterLabel && !props.renderSelected ? "" : undefined}
      className={["mp-time-range",rootAttrs.className].filter(Boolean).join(" ")} onClick={event=>{
        if (disabled) return;
        rootAttrs.onClick?.(event);
        if (!event.defaultPrevented && !blocked && isFieldBodyClick(event.target, props.openTriggerTarget)) openFromField();
      }}>
      <FieldDecorator {...decoration} size={decoration.size ?? group?.size ?? settings.size ?? "md"} variant={decoration.variant ?? group?.variant ?? "outline"} status={resolvedStatus} disabled={disabled || disabledByFieldset} readOnly={readOnly} hint={!(settings.hasOuterLabel ?? settings.labelId) && Boolean(decoration.hint ?? group?.hint)}
        filled={texts.some(Boolean)} focused={focused} composing={composing} placeholder={props.placeholders[0]}
        clearButton={props.clearable && !blocked && texts.some(Boolean) && <FieldClearButton renderIcon={decoration.renderClearIcon} label={t("common.clear")}
          onClear={clearDirect}/>}
        suffix={<><TimeOpenTrigger className="mp-picker-field__open-trigger" label={props.labels.join(" / ")}
          panelId={popupId} focus={focused} popupOpen={open} disabled={blocked}
          onToggle={() => { finishText(false); setOpen(!open); }} renderIcon={props.renderSuffixIcon}/>{decoration.suffix}<InputFeedback status={settings.feedbackStatus} /></>}>
        <span className="mp-picker-field__controls"
          role={groupLabel ? "group" : undefined} aria-labelledby={groupLabel}>
        {props.renderSelected ? props.renderSelected() : [0,1].map(i=>{
          return <Fragment key={i}>{i===1 && <span className="mp-picker-field__separator" aria-hidden="true">{props.renderSeparator ? props.renderSeparator() : props.separator}</span>}
            {labelEndpoints && <span hidden id={props.controlId + "-endpoint-" + i}>{t(i ? "fieldPresentation.rangeEnd" : "fieldPresentation.rangeStart")}</span>}
            <input {...native} autoComplete="off" id={i===0 ? props.controlId : props.controlId+"-"+i} ref={el=>{inputs.current[i]=el;}}
              className="mp-picker-field__input" role="combobox" aria-haspopup="dialog"
              aria-expanded={open} aria-controls={open ? popupId : native["aria-controls"]} aria-invalid={resolvedStatus === "danger" ? true : native["aria-invalid"]}
              aria-label={props.name ?? props.labels[i]} aria-labelledby={labelEndpoints ? groupLabel + " " + props.controlId + "-endpoint-" + i : props.labelId}
              aria-describedby={mergeDescription(props.description, i === 1 ? endHintId : undefined)}
              placeholder={props.placeholders[i]} disabled={disabled} readOnly={!editable} value={draft?.[i] ?? texts[i]}
              onFocus={()=>{
                if (!blocked) setActive(i);
                if (!focused) {setFocused(true);settings.notify?.("focus");}
              }}
              onClick={()=>{ if (!blocked) setActive(i); }}
              onBlur={event=>{
                if (inputs.current.some(el=>el && el===event.relatedTarget)) return;
                finishText();setDraft(undefined);setComposing(false);setFocused(false);settings.notify?.("blur");
              }}
              onKeyDown={event=>handleKey(event,i)} onKeyUp={event=>handleKey(event,i)}
              onCompositionStart={event=>{native.onCompositionStart?.(event); if (editable && canInteract()) setComposing(true);}}
              onCompositionEnd={event=>{
                native.onCompositionEnd?.(event);
                setComposing(false);
                if (editable && focused && canInteract()) {const next=[...(draft ?? texts)];next[i]=event.currentTarget.value;setDraft(next);}
              }}
              onChange={event=>{if(editable && canInteract()){const next=[...(draft ?? texts)];next[i]=event.target.value;setDraft(next);}}}
              />
            {i === 1 && endHintId && <span id={endHintId} className="mp-picker-field__separator">{t("timeRangeNextDay")}</span>}
          </Fragment>;
        })}</span>
      </FieldDecorator>
    </div>
  </InternalTrigger>;
});
