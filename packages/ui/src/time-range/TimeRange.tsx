"use client";
import { resolveTimeEmptyValue } from "../time/empty-value";
import { panelPresentation, type TimePanelPresentationProps, type TimePopupPresentationProps } from "../time/presentation-props";
import { splitInputFormAttributes, type InputFormAttributes } from "../_utils/input-form-attributes";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { timeRangeProps } from "./props";
import { forwardRef, useCallback, useContext, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from "react";
import { RangeEndpointContext } from "./active-endpoint";
import { TimePopupActionsContext } from "../time/popup-actions";
import { DirectTimeRange } from "./DirectTimeRange";
import type { TriggerProps } from "../trigger";
import { InputPendingFeedback } from "../input/InputEditor";
import { InputGroupContext } from "../input/context";
import { FieldEditor, type CommitGuard, type FieldEditorHandle } from "../_components/FieldEditor";
import { fieldReadClass } from "../_components/field-edit-mode";
import { isTabStop } from "../utils/focusable";
import { cloneEditorValue } from "../_components/clone-editor-value";
import { mergeDescription, useFieldEmptyValues, useFormField } from "../form/context";
import { useI18n } from "../locale-provider/LocaleProvider";
import { getTimeCommitValue } from "../time/time-commit";
import { formatTimeValue, parseTimeValue } from "../time/time-value";
import type { InputProps } from "../input/props";
import type { TimeSuffixIconSlotProps } from "../time/TimeOpenTrigger";
import type { TimeInstance } from "../time/Time";
import { HostedTimePanel } from "../time/TimePicker";
import { TimeRangePicker, type TimeRangePickerProps } from "./TimeRangePicker";
import { initialRange, sameRange, type TimeRangeModelValue } from "./range-value";

type Decoration=Pick<InputProps,"size"|"variant"|"status"|"hint"|"loading"|"loadingMode"|"prefix"|"suffix"|"renderClearIcon">;
export interface TimeRangeProps extends Omit<TimeRangePickerProps,"onValueChange"|"onChange"|"value"|"elevation"|"prefix">, Decoration, InputFormAttributes {
  ref?: Ref<TimeInstance>;
  value?: TimeRangeModelValue;
  onValueChange?: (value: TimeRangeModelValue) => void;
  onChange?: (value: TimeRangeModelValue, dates: (Date | undefined)[] | undefined) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  emptyValues?: readonly unknown[];
  emptyValue?: TimeRangeModelValue | (() => TimeRangeModelValue);
  emptyText?: string;
  clearable?: boolean;
  readPretty?: boolean;
  separator?: string;
  placeholder?: string | readonly string[];
  editMode?: "popup" | "direct";
  inputEditable?: boolean;
  onClear?: () => void;
  popupProps?: TimePopupPresentationProps<Partial<TriggerProps>>;
  timeRangePickerProps?: TimePanelPresentationProps<TimeRangePickerProps>;
  openTriggerTarget?: "field" | "icon";
  beforeCommit?: CommitGuard<TimeRangeModelValue>;
  popupContainer?: string | HTMLElement | false;
  renderSelected?: () => ReactNode;
  renderSeparator?: () => ReactNode;
  renderSuffixIcon?: (scope: TimeSuffixIconSlotProps) => ReactNode;
  renderRead?: (scope: {value: TimeRangeModelValue; text: string}) => ReactNode;
}
const TimeRangeField = forwardRef<TimeInstance, TimeRangeProps>(function TimeRangeField(props, ref) {
  const {value: supplied, defaultValue, id, open, defaultOpen, onOpenChange, openTriggerTarget,
    size,variant,status,hint,loading,loadingMode,prefix,suffix,renderClearIcon,
    beforeCommit, popupContainer, emptyValues, emptyValue, emptyText, clearable, readPretty, renderRead, renderSelected, renderSeparator, renderSuffixIcon,
    separator=" ~ ", placeholder, editMode, inputEditable, onClear, popupProps, timeRangePickerProps, format, use12Hours, timeFields, step, min, max, disabledHours, disabledMinutes,
    disabledSeconds, rangeGrouping, showNextDay, disabled, readOnly, showNowButton, hideDisabledOptions, onSelect, onValueChange, onChange,
    renderActions, renderExtra, pickerProps, disableConfirm: _disableConfirm, onConfirm: _onConfirm,
    className, style, "aria-label": name, "aria-labelledby": labelledBy,
    "aria-describedby": describedBy, ...fieldAttrs} = props;
  const { input: formAttributes, rest: attrs } = splitInputFormAttributes(fieldAttrs);
  const rules={format,use12Hours,step,min,max,disabledHours,disabledMinutes,disabledSeconds,showNextDay};
  const {settings,controlId}=useFormField(id);
  const group=useContext(InputGroupContext);
  useFieldEmptyValues(settings, emptyValues);
  const {t}=useI18n();
  const editor=useRef<FieldEditorHandle>(null);
  const direct=useRef<TimeInstance>(null);
  const mode=editMode ?? settings.editMode ?? "popup";
  const popupBlocked=Boolean((disabled ?? group?.disabled ?? settings.disabled) || (readOnly ?? group?.readOnly ?? settings.readOnly));
  const [popupEndpoint,setPopupEndpoint]=useState(0);
  const resetPopupEndpoint=useCallback(()=>setPopupEndpoint(0),[]);
  useImperativeHandle(ref,()=>({
    focus(index = 0) {
      if (mode === "direct") {
        direct.current?.focus(index);
      } else if (!popupBlocked && editor.current) {
        setPopupEndpoint(index === 1 ? 1 : 0);
        editor.current.focus();
      }
    },
    blur:()=>mode==="direct" ? direct.current?.blur() : editor.current?.blur(),
  }));
  const [local,setLocal]=useState<TimeRangeModelValue>(defaultValue);
  const controlled=Object.hasOwn(props,"value");
  const value=controlled ? supplied : local;
  const isEmpty=(candidate:TimeRangeModelValue)=>(emptyValues ?? settings.emptyValues ?? [undefined,null,""]).includes(candidate) || candidate?.length===0;
  const pretty=readPretty ?? settings.readPretty;
  const summary=isEmpty(value) ? "" : value?.map(v=>formatTimeValue(v,rules) ?? "").filter(Boolean).join(separator) ?? "";
  const labelId=labelledBy ?? settings.labelId;
  const description=mergeDescription(describedBy,settings.descriptionId);
  function publish(next: TimeRangeModelValue) {
    if (!controlled) setLocal(next);
    onValueChange?.(cloneEditorValue(next));
    onChange?.(next,next?.map(v=>parseTimeValue(v,rules)?.toDate()));
    settings.notify?.("change");
  }
  if (pretty) {
    const text=summary || (emptyText ?? settings.emptyText ?? "-");
    return <div {...attrs} id={controlId} style={style} className={fieldReadClass(size ?? group?.size, settings.size, className)} aria-label={name} aria-labelledby={labelId} aria-describedby={description} aria-busy={loading || undefined}>
      {renderRead ? renderRead({value,text}) : text}</div>;
  }
  const sides=[t("timeRangeStart"),t("timeRangeEnd")];
  const placeholders=sides.map((side,i)=>typeof placeholder==="string" ? placeholder : placeholder ? placeholder[i] ?? "" : side);
  const panelProps={...panelPresentation(timeRangePickerProps),...rules,rangeGrouping,timeFields,pickerProps,hideDisabledOptions,showNowButton,renderExtra,renderActions,onSelect};
  if (mode==="direct") return <DirectTimeRange ref={direct} value={isEmpty(value) ? undefined : value} publish={publish}
    decoration={{size,variant,status,hint,loading,loadingMode,prefix,suffix,renderClearIcon}}
    controlId={controlId} settings={settings} panelProps={panelProps} disabled={disabled} readOnly={readOnly}
    formAttributes={formAttributes} rootAttrs={{...attrs,className,style}} placeholders={placeholders} labels={sides} name={name} labelId={labelledBy} description={description}
    inputEditable={inputEditable} open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}
    openTriggerTarget={openTriggerTarget} popupContainer={popupContainer} popupProps={popupProps} separator={separator}
    renderSelected={renderSelected} renderSeparator={renderSeparator} renderSuffixIcon={renderSuffixIcon}
    clearable={clearable} onClear={onClear} emptyValue={emptyValue} disableConfirm={_disableConfirm} onConfirm={_onConfirm}/>;
  return <div {...attrs} className={["mp-time-range", `mp-time-range--${mode}`, "mp-field-presentation-host", className].filter(Boolean).join(" ")} style={style}>
    <FieldEditor<TimeRangeModelValue> editorRef={editor} id={controlId} value={value} text={summary}
      referenceLoading={loading} referenceFeedback={<InputPendingFeedback/>}
      options={{open,defaultOpen,onOpenChange,openTriggerTarget,size,popupContainer:popupContainer ?? popupProps?.popupContainer,beforeCommit,
        placeholder:typeof placeholder === "string" ? placeholder : undefined,
        "aria-label":name,"aria-labelledby":labelId,"aria-describedby":description}}
      blocked={popupBlocked}
      showAuxiliaryActions
      showAuxiliaryFeedback
      onClosed={resetPopupEndpoint}
      focusTarget={panel => {
        const wheel = panel.querySelector<HTMLElement>(".mp-picker[data-temporal-split]");
        if (!wheel) return undefined;
        const columns = Array.from(wheel.querySelectorAll<HTMLElement>('[role="listbox"]'));
        const split = Number(wheel.dataset.temporalSplit);
        if (columns.length <= split) return columns.find(isTabStop);
        return columns.slice(popupEndpoint * split, (popupEndpoint + 1) * split).find(isTabStop);
      }}
      initializeDraft={v=>initialRange(isEmpty(v) ? undefined : v,rules) ?? v} equal={sameRange} copyValue={cloneEditorValue}
      confirmOncePerSelection
      valid={v=>isEmpty(v) || Array.isArray(getTimeCommitValue(v,rules,true))}
      clear={clearable ? ()=>resolveTimeEmptyValue(emptyValue, Array.isArray(value) ? [] : defaultValue) : undefined}
      publish={publish} publishShortcut={publish}
      resetControlOnClose
      renderField={(draft, update, pending, _confirm, _error, _select, _actions, _readDraft, canInteract) => (
        <HostedTimePanel.Provider value={canInteract}>
          <TimePopupActionsContext.Provider value={true}>
            <RangeEndpointContext.Provider value={{index:popupEndpoint,setIndex:setPopupEndpoint}}>
              <TimeRangePicker {...panelProps} value={isEmpty(draft) ? undefined : draft ?? undefined}
                disabled={pending} disableConfirm onSelect={(next,dates) => {update(next); onSelect?.(next,dates);}}/>
            </RangeEndpointContext.Provider>
          </TimePopupActionsContext.Provider>
        </HostedTimePanel.Provider>
      )}
    />
  </div>;
});
export const TimeRange = Object.assign(withPropsDefaults<TimeRangeProps, TimeInstance>(TimeRangeField, timeRangeProps), { Picker: TimeRangePicker });
