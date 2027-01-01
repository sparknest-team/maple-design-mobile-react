"use client";
import { wheelPresentation, type TimeWheelPresentationProps } from "./presentation-props";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useTimePanelModel } from "./use-time-panel-model";
import { useImmediateTimeCommit } from "./use-immediate-time-commit";
import { timePickerProps } from "./props";
import { navigateTimeColumns, usePanelClock } from "./panel-tools";
import { createContext, forwardRef, useContext, useState, type HTMLAttributes, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Button from "../button";
import { temporalDefaults } from "../locale/defaults/temporal";
import { useI18n } from "../locale/runtime";
import { Picker } from "../picker/Picker";
import type { PickerProps } from "../picker/props";
import type { TimePickerField } from "../_components/picker-field/fields";
import { getTimePickerChange, getTimePickerColumnLabels, useTimePickerState } from "./picker-columns";
import { resolveTimeFormat } from "./time-format";
import { TimePopupActionsContext, useTimePopupActions } from "./popup-actions";
import { formatTimeValue, getFormattedTimeChoices, isFormattedTimeAllowed, parseTimeValue, sameTimeValue, type FormattedTimeRules, type TimeValue } from "./time-value";

type TimeEvent = (value: string, date: Date) => void;
export interface TimePickerActions {
  value?: TimeValue | null;
  canConfirm: boolean;
  nowDisabled: boolean;
  selectNow(): boolean;
  confirm(): boolean;
}
export interface TimePickerProps extends FormattedTimeRules, Omit<HTMLAttributes<HTMLDivElement>, "onSelect" | "onChange" | "defaultValue" | "children"> {
  value?: TimeValue | null;
  defaultValue?: TimeValue | null;
  timeFields?: readonly TimePickerField[];
  hideDisabledOptions?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  disableConfirm?: boolean;
  showNowButton?: boolean;
  elevation?: number | boolean;
  pickerProps?: TimeWheelPresentationProps<PickerProps>;
  onChange?: TimeEvent;
  onConfirm?: TimeEvent;
  onSelect?: TimeEvent;
  renderExtra?: () => ReactNode;
  renderActions?: (actions: TimePickerActions) => ReactNode;
}

export const HostedTimePanel = createContext<(() => boolean) | undefined>(undefined);

const PickerControl = forwardRef<HTMLDivElement, TimePickerProps>(function TimePicker(props, ref) {
  const {value, defaultValue, disabled, readOnly, disableConfirm, showNowButton=true,
  elevation=false, onKeyDown, pickerProps, renderExtra, renderActions, onChange, onSelect, onConfirm, className,
  timeFields, hideDisabledOptions, format, use12Hours, step, min, max, disabledHours, disabledMinutes, disabledSeconds, ...attrs} = props;
  const rules = {format, use12Hours, step, min, max, disabledHours, disabledMinutes, disabledSeconds, timeFields, hideDisabledOptions};
  const {t} = useI18n(temporalDefaults);
  const blocked = Boolean(disabled || readOnly);
  const canInteract = useContext(HostedTimePanel);
  const {
    model, modelSnapshot, modelChanged, draft, setDraft, stageDraft, readDraft,
    confirmationRequired, readConfirmationRequired, clearConfirmation, commitLocal,
  } = useTimePanelModel(value, defaultValue, sameTimeValue, canInteract !== undefined || props.value !== undefined);
  const [initialized, setInitialized] = useState(false);
  const initialCandidate = !initialized && !blocked && (draft == null || draft === "")
    ? getFormattedTimeChoices(undefined, rules).value : undefined;
  if (!modelChanged && !initialized && !blocked) {
    if (initialCandidate !== undefined) setDraft(initialCandidate);
    if (initialCandidate !== undefined || (draft != null && draft !== "")) setInitialized(true);
  }
  const clock = usePanelClock(!blocked && showNowButton);
  const wheel = useTimePickerState(draft ?? undefined, rules);
  const labels = getTimePickerColumnLabels(rules, t);
  const { host, popupOwnsConfirm } = useTimePopupActions();
  function commit(candidate: TimeValue | null | undefined) {
    if (canInteract?.() === false) return false;
    const output = formatTimeValue(candidate, rules);
    const date = parseTimeValue(candidate, rules)?.toDate();
    if (blocked || !output || !date || !isFormattedTimeAllowed(output, rules)) return false;
    if (output !== formatTimeValue(model, rules)) {
      commitLocal(output);
      onChange?.(output, date);
    }
    onConfirm?.(output, date);
    clearConfirmation();
    return true;
  }
  const { publishSelection, confirmSelection } =
    useImmediateTimeCommit(modelSnapshot, () => !!disableConfirm && !readConfirmationRequired(), commit);
  function select(output: string | undefined, now = false) {
    if (blocked || canInteract?.() === false || !output || !isFormattedTimeAllowed(output, rules)) return false;
    stageDraft(output, now);
    publishSelection(output, () => onSelect?.(output, parseTimeValue(output, rules)!.toDate()), !now);
    return true;
  }
  const actions: TimePickerActions = {
    value: draft, canConfirm: !blocked && isFormattedTimeAllowed(draft, rules),
    confirm: () => confirmSelection(readDraft()),
    nowDisabled: blocked || !isFormattedTimeAllowed(clock, rules),
    selectNow: () => showNowButton && select(formatTimeValue(new Date(), rules), true),
  };
  const showConfirm = !popupOwnsConfirm && (!disableConfirm || confirmationRequired);
  const nowAction = !renderActions && showNowButton && <Button variant="text" disabled={actions.nowDisabled}
    onClick={actions.selectNow}>{t("datePickerNowButtonText")}</Button>;
  const classes = ["mp-time-picker", elevation !== false && "mp-elevation--" + (elevation === true || !Number.isFinite(elevation) ? 2 : Math.min(24, Math.max(0, Math.round(elevation)))),
    resolveTimeFormat(rules).useSeconds && "mp-time-picker--with-seconds", className];
  const panel = <div {...attrs} ref={ref} className={classes.filter(Boolean).join(" ")} onKeyDown={event => {
    onKeyDown?.(event);
    if (!blocked) navigateTimeColumns(event);
  }}>
    <div className="mp-time-picker__column-labels">{labels.map((label, index) =>
      <span className="mp-time-picker__column-label" key={index}>{label}</span>)}</div>
    <Picker {...wheelPresentation(pickerProps)}
      className={["mp-time-picker__wheel", pickerProps?.className].filter(Boolean).join(" ")}
      toolbar={false} columnLabels={labels} value={wheel.value} columns={wheel.columns} disabled={blocked}
      onChange={values => select(getTimePickerChange(values, rules, readDraft() ?? undefined))}/>
    {renderExtra?.()}
    {nowAction && host?.actions && createPortal(nowAction, host.actions)}
    {(renderActions || !host && nowAction || showConfirm) && <div className="mp-time-picker__actions">
      {renderActions ? renderActions(actions) : <>
        {!host && nowAction}
        {showConfirm && <Button className="mp-time-picker__confirm" status="primary"
          disabled={!actions.canConfirm} onClick={actions.confirm}>{t("pickerConfirmButtonText")}</Button>}
      </>}
    </div>}
  </div>;
  return popupOwnsConfirm ? <TimePopupActionsContext.Provider value={false}>{panel}</TimePopupActionsContext.Provider> : panel;
});
export const TimePicker = withPropsDefaults<TimePickerProps, HTMLDivElement>(PickerControl, timePickerProps);
