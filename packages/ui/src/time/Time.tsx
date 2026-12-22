"use client";
import { useDirectTimeClear } from "./use-direct-time-clear";
import { useTimeFieldConfirmation } from "./use-time-field-confirmation";
import { useDirectPickerOpen } from "../_components/picker-field/use-direct-picker-open";
import { resolveTimeEmptyValue } from "../time/empty-value";
import { handleTimeFieldKey } from "./field-keyboard";
import { isFieldBodyClick } from "../_components/picker-field/open-trigger";
import { panelPresentation, popupPresentation, type TimePanelPresentationProps, type TimePopupPresentationProps } from "./presentation-props";
import { splitDirectPickerAttributes, type InputFormAttributes } from "../_utils/input-form-attributes";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { timeProps } from "./props";
import { forwardRef, useContext, useId, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from "react";
import { InputGroupContext } from "../input/context";
import { InputPendingFeedback } from "../input/InputEditor";
import { InputFeedback } from "../input/InputFeedback";
import { FieldEditor, type CommitGuard, type EditorOptions, type FieldEditorHandle } from "../_components/FieldEditor";
import { fieldReadClass } from "../_components/field-edit-mode";
import { cloneEditorValue } from "../_components/clone-editor-value";
import { FieldDecorator } from "../_components/FieldDecorator";
import { FieldClearButton } from "../_components/FieldClearButton";
import { mergeDescription, useFieldEmptyValues, useFormField } from "../form/context";
import type { InputProps } from "../input/props";
import { useI18n } from "../locale-provider/LocaleProvider";
import type { TriggerProps } from "../trigger";
import { InternalTrigger } from "../trigger/Trigger";
import { TimeOpenTrigger, type TimeSuffixIconSlotProps } from "./TimeOpenTrigger";
import { HostedTimePanel, TimePicker, type TimePickerProps } from "./TimePicker";
import { TimePopupActionsContext } from "./popup-actions";
import { formatTimeValue, getFormattedTimeChoices, isFormattedTimeAllowed, parseTimeValue, type TimeValue } from "./time-value";

export type TimeModelValue = TimeValue | null | undefined;
export interface TimeInstance { focus(index?: number): void; blur(): void }
type Decoration = Pick<InputProps, "hint"|"variant"|"status"|"size"|"loading"|"loadingMode"|"prefix"|"suffix"|"renderClearIcon">;
export interface TimeProps extends Omit<TimePickerProps, "onValueChange"|"onChange"|"value"|"elevation"|"prefix"|"defaultFormat">, Decoration, InputFormAttributes {
  ref?: Ref<TimeInstance>;
  editMode?: EditorOptions<TimeModelValue>["editMode"];
  beforeCommit?: CommitGuard<TimeModelValue>;
  value?: TimeModelValue;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onValueChange?: (value: TimeModelValue) => void;
  onChange?: (value: TimeModelValue, date: Date | undefined) => void;
  clearable?: boolean;
  onClear?: () => void;
  emptyValue?: TimeModelValue | (() => TimeModelValue);
  emptyValues?: readonly unknown[];
  emptyText?: string;
  readPretty?: boolean;
  renderSelected?: () => ReactNode;
  renderSuffixIcon?: (scope: TimeSuffixIconSlotProps) => ReactNode;
  renderRead?: (scope: {value: TimeModelValue; text: string}) => ReactNode;
  inputEditable?: boolean;
  openTriggerTarget?: "field" | "icon";
  placeholder?: string;
  popupContainer?: TriggerProps["popupContainer"];
  popupProps?: TimePopupPresentationProps<Partial<TriggerProps>>;
  timePickerProps?: TimePanelPresentationProps<TimePickerProps>;
}

function sameTimeInput(left: TimeModelValue, right: TimeModelValue) {
  return left instanceof Date && right instanceof Date ? Object.is(left.getTime(), right.getTime()) : Object.is(left, right);
}

const TimeField = forwardRef<TimeInstance, TimeProps>(function TimeField(props, ref) {
  const {editMode, beforeCommit, value: supplied, defaultValue, open: suppliedOpen, defaultOpen, onOpenChange, onValueChange, onChange, onConfirm, onSelect,
    clearable, onClear, emptyValue, emptyValues, emptyText, readPretty, renderRead, renderSelected, renderSuffixIcon, inputEditable,
    openTriggerTarget="field", popupContainer, popupProps, timePickerProps, placeholder, format, min, max, step,
    disabledHours, disabledMinutes, disabledSeconds, use12Hours, timeFields, hideDisabledOptions, showNowButton,
    disableConfirm, readOnly, disabled, renderExtra, renderActions, pickerProps, hint,
    variant, status, size, loading, loadingMode, prefix, suffix, renderClearIcon,
    id, className, style, "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy, "aria-describedby": ariaDescribedBy, "aria-invalid": ariaInvalid, ...attrs} = props;
  const rules = {format, min, max, step, disabledHours, disabledMinutes, disabledSeconds, use12Hours};
  const {settings, controlId} = useFormField(id);
  const group = useContext(InputGroupContext);
  useFieldEmptyValues(settings, emptyValues);
  const resolvedStatus = status ?? group?.status ?? settings.status;
  const {t} = useI18n();
  const [local, setLocal] = useState<TimeModelValue>(defaultValue);
  const controlled = Object.hasOwn(props, "value");
  const value = controlled ? supplied : local;
  const isEmpty = (emptyValues ?? settings.emptyValues ?? [null, undefined, ""]).includes(value);
  const text = isEmpty ? "" : formatTimeValue(value, rules) ?? "";
  const locked = disabled ?? group?.disabled ?? settings.disabled ?? false;
  const readonly = readOnly ?? group?.readOnly ?? settings.readOnly ?? false;
  const blocked = locked || readonly;
  const pretty = readPretty ?? settings.readPretty;
  const mode = editMode ?? settings.editMode ?? "popup";
  const { open, setOpen, setReference, disabledByFieldset, canInteract } = useDirectPickerOpen(
    suppliedOpen, defaultOpen, blocked || Boolean(pretty), onOpenChange, mode === "direct",
  );
  const [focused, setFocused] = useState(false);
  const [typed, setTyped] = useState<string>();
  const [composing, setComposing] = useState(false);
  const editable = Boolean(inputEditable && !blocked && !pretty && !disabledByFieldset);
  const [previousEditable, setPreviousEditable] = useState(editable);
  if (editable !== previousEditable) {
    setPreviousEditable(editable);
    setTyped(undefined);
    setComposing(false);
  }
  const confirmation = useTimeFieldConfirmation(mode === "direct" && open, text);
  const editor = useRef<FieldEditorHandle>(null);
  const input = useRef<HTMLInputElement>(null);
  const popupId = useId();
  useImperativeHandle(ref, () => ({
    focus: () => mode === "popup" ? editor.current?.focus() : input.current?.focus(),
    blur: () => { if (mode === "popup") editor.current?.blur(); else { input.current?.blur(); setOpen(false); } },
  }));
  function publish(next: TimeModelValue, date?: Date) {
    if (!controlled) setLocal(next);
    onValueChange?.(cloneEditorValue(next));
    onChange?.(next, date);
    settings.notify?.("change");
  }
  const clearDirect = useDirectTimeClear<typeof value>({
    value: value,
    canClear: () => mode === "direct" && !!clearable && !isEmpty && canInteract(),
    resolve: () => resolveTimeEmptyValue(emptyValue, undefined),
    apply(next) {
      setTyped(undefined);
      publish(next);
      setOpen(false);
      onClear?.();
      settings.notify?.("clear");
    },
  });
  function finish(next: string, date: Date, returnFocus = true, close = true) {
    if (!canInteract() || (returnFocus && !confirmation.confirm(next))) return;
    setTyped(undefined);
    if (next !== text) publish(next, date);
    onConfirm?.(next, date);
    if (close) setOpen(false);
    if (returnFocus) input.current?.focus();
  }
  function commitText(close = true) {
    if (typed === undefined || !editable || composing || !canInteract()) return;
    setTyped(undefined);
    if (isFormattedTimeAllowed(typed, rules)) {
      finish(formatTimeValue(typed, rules)!, parseTimeValue(typed, rules)!.toDate(), false, close);
    }
  }
  function openFromField() {
    commitText(false);
    setOpen(true);
  }
  const name = ariaLabel;
  const labelId = ariaLabelledBy ?? settings.labelId;
  const description = mergeDescription(ariaDescribedBy, settings.descriptionId);
  if (pretty) {
    const summary = text || (emptyText ?? settings.emptyText ?? "-");
    return <div {...attrs} className={fieldReadClass(size ?? group?.size, settings.size, className)} style={style} id={controlId} aria-label={name} aria-labelledby={labelId} aria-describedby={description} aria-busy={loading || undefined}>
      {renderRead ? renderRead({value,text:summary}) : summary}</div>;
  }
  const placeholderText = placeholder ?? t("timePickerHint");
  if (mode === "popup") {
    const empties = emptyValues ?? settings.emptyValues ?? [null, undefined, ""];
    const isVacant = (candidate: TimeModelValue) => empties.includes(candidate);
    function submit(next: TimeModelValue) {
      publish(next, parseTimeValue(next, rules)?.toDate());
    }
    return <div {...attrs} className={["mp-time", "mp-time--popup", "mp-field-presentation-host", className].filter(Boolean).join(" ")} style={style}>
      <FieldEditor<TimeModelValue> editorRef={editor} id={controlId} blocked={blocked} value={value}
        referenceLoading={loading} referenceFeedback={<InputPendingFeedback/>}
        options={{open:suppliedOpen, defaultOpen, onOpenChange, beforeCommit, popupContainer:popupContainer ?? popupProps?.popupContainer, openTriggerTarget, size,
          placeholder:placeholderText, "aria-label":name, "aria-labelledby":labelId, "aria-describedby":description}}
        text={text} copyValue={cloneEditorValue} equal={sameTimeInput} confirmOncePerSelection
        initializeDraft={current => isVacant(current) ? getFormattedTimeChoices(undefined,rules).value ?? current : current}
        valid={draft => isVacant(draft) || isFormattedTimeAllowed(draft,rules)}
        publish={submit} publishShortcut={submit}
        clear={clearable ? () => resolveTimeEmptyValue(emptyValue, defaultValue) : undefined}
        showAuxiliaryActions
        showAuxiliaryFeedback
        resetControlOnClose
        renderField={(draft, update, pending, _confirm, _error, _select, _actions, _readDraft, canInteract) => (
          <HostedTimePanel.Provider value={canInteract}>
            <TimePopupActionsContext.Provider value={true}>
              <TimePicker {...panelPresentation(timePickerProps)} {...rules}
                value={isVacant(draft) ? undefined : draft ?? undefined} timeFields={timeFields}
                disabled={pending} hideDisabledOptions={hideDisabledOptions} pickerProps={pickerProps}
                disableConfirm showNowButton={showNowButton} renderExtra={renderExtra} renderActions={renderActions}
                onSelect={(next,date) => {update(next); onSelect?.(next,date);}}/>
            </TimePopupActionsContext.Provider>
          </HostedTimePanel.Provider>
        )}/>
    </div>;
  }
  const keyboard = {
    open, blocked, composing, editable,
    openPanel: openFromField,
    closePanel: () => setOpen(false),
    cancel: () => { setTyped(undefined); setOpen(false); },
    commitDraft: typed !== undefined ? commitText : undefined,
  };
  const { input: native, root } = splitDirectPickerAttributes(attrs);
  const panel = open && <div id={popupId} role="dialog" aria-label={placeholderText} className="mp-time__panel">
    <HostedTimePanel.Provider value={canInteract}>
      <TimePicker {...panelPresentation(timePickerProps)} {...rules}
        value={isEmpty ? undefined : value ?? undefined} timeFields={timeFields} hideDisabledOptions={hideDisabledOptions}
        pickerProps={pickerProps} disableConfirm={disableConfirm} showNowButton={showNowButton}
        renderExtra={renderExtra} renderActions={renderActions}
        onSelect={(next, date) => { confirmation.select(); onSelect?.(next, date); }} onConfirm={finish}/>
    </HostedTimePanel.Provider>
  </div>;
  return <InternalTrigger {...popupPresentation(popupProps)} open={open} trigger="manual" preventFocus onOpenChange={setOpen} disabled={blocked || disabledByFieldset}
    popupOffset={4} closeOnClickReference={false} unmountOnClose fitPopupHeight=".mp-time__panel"
    popupClass={["mp-time-field-popover", popupProps?.popupClass]}
    placement={popupProps?.placement ?? "bottom-start"} popupContainer={popupContainer ?? popupProps?.popupContainer} content={panel}>
    <div {...root} ref={setReference} style={style} className={["mp-time",className].filter(Boolean).join(" ")} onClick={event => {
      if (locked) return;
      attrs.onClick?.(event);
      if (!event.defaultPrevented && !blocked && isFieldBodyClick(event.target, openTriggerTarget)) openFromField();
    }}>
      <FieldDecorator size={size ?? group?.size ?? settings.size ?? "md"} variant={variant ?? group?.variant ?? "outline"} status={resolvedStatus} hint={!(settings.hasOuterLabel ?? settings.labelId) && Boolean(hint ?? group?.hint)} placeholder={placeholderText}
        disabled={locked || disabledByFieldset} readOnly={readonly} filled={!!text} focused={focused} composing={composing}
        loading={loading} loadingMode={loadingMode}
        prefix={prefix} suffix={<><TimeOpenTrigger className="mp-time__input-trigger" label={placeholderText}
          panelId={popupId} focus={focused} popupOpen={open} disabled={blocked}
          onToggle={() => { commitText(false); setOpen(!open); }} renderIcon={renderSuffixIcon}/>{suffix}<InputFeedback status={settings.feedbackStatus} /></>}
        clearButton={clearable && !blocked && !isEmpty && <FieldClearButton label={t("common.clear","Clear")} renderIcon={renderClearIcon}
          onClear={clearDirect}/>}>
        {renderSelected ? renderSelected() : <input {...native} autoComplete="off" ref={input} id={controlId} role="combobox" aria-haspopup="dialog" aria-expanded={open}
          aria-controls={open ? popupId : native["aria-controls"]} aria-label={name} aria-labelledby={labelId} aria-describedby={description}
          aria-invalid={resolvedStatus === "danger" ? true : ariaInvalid} placeholder={placeholderText}
          disabled={locked} readOnly={readonly || !inputEditable} value={typed ?? text}
          onFocus={() => {setFocused(true); settings.notify?.("focus");}}
          onBlur={() => {commitText(); setFocused(false); setComposing(false); setTyped(undefined); settings.notify?.("blur");}}
          onCompositionStart={event => {native.onCompositionStart?.(event); if (editable && canInteract()) setComposing(true);}}
          onCompositionEnd={event => {
            native.onCompositionEnd?.(event);
            setComposing(false);
            if (editable && focused && canInteract()) setTyped(event.currentTarget.value);
          }}
          onChange={event => {if (editable && canInteract()) setTyped(event.target.value);}}
          onKeyDown={event => { native.onKeyDown?.(event); handleTimeFieldKey(event, keyboard); }}
          onKeyUp={event => { native.onKeyUp?.(event); handleTimeFieldKey(event, keyboard); }}/>}
      </FieldDecorator>
    </div>
  </InternalTrigger>;
});
export const Time = Object.assign(withPropsDefaults<TimeProps, TimeInstance>(TimeField, timeProps), { Picker: TimePicker });
