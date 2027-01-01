"use client";
import { wheelPresentation } from "../time/presentation-props";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useTimePanelModel } from "../time/use-time-panel-model";
import { useImmediateTimeCommit } from "../time/use-immediate-time-commit";
import { timeRangePickerProps } from "./props";
import { forwardRef, useContext, useMemo, useRef, useState, type ReactNode, type SyntheticEvent } from "react";
import { createPortal } from "react-dom";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { RangeTimeCaptions } from "../_components/picker-field/RangeTimeCaptions";
import { RangeEndpointSwitch } from "../_components/picker-field/RangeEndpointSwitch";
import Button from "../button";
import { temporalDefaults } from "../locale/defaults/temporal";
import { useI18n } from "../locale/runtime";
import { Picker } from "../picker/Picker";
import { HostedTimePanel, type TimePickerProps } from "../time/TimePicker";
import { navigateTimeColumns, usePanelClock } from "../time/panel-tools";
import { getTimePickerChange, getTimePickerColumnLabels, useTimePickerState } from "../time/picker-columns";
import { getTimeCommitValue } from "../time/time-commit";
import { formatTimeValue, isFormattedTimeAllowed, parseTimeValue, toClockValue, type TimeValue } from "../time/time-value";
import { RangeEndpointContext } from "./active-endpoint";
import { TimePopupActionsContext, useTimePopupActions } from "../time/popup-actions";
import { initialRange, sameRange } from "./range-value";
import { isTimeRangeNextDay } from "./picker-utils";

type RangeValue = (TimeValue | undefined)[] | null;
type RangeEvent = (value: string[], dates: Date[]) => void;
export interface TimeRangePickerActions {
  value?: RangeValue;
  canConfirm: boolean;
  nowDisabled: boolean;
  selectNow(): boolean;
  confirm(): boolean;
}
export interface TimeRangePickerProps extends Omit<TimePickerProps,"value"|"defaultValue"|"onSelect"|"onChange"|"onConfirm"|"renderActions"> {
  value?: RangeValue;
  defaultValue?: RangeValue;
  onSelect?: (value: (string | undefined)[], dates: (Date | undefined)[]) => void;
  onChange?: RangeEvent;
  onConfirm?: RangeEvent;
  rangeGrouping?: "endpoint" | "part";
  showNextDay?: boolean;
  renderActions?: (actions: TimeRangePickerActions) => ReactNode;
}

const PickerControl = forwardRef<HTMLDivElement, TimeRangePickerProps>(function TimeRangePicker(props, ref) {
  const {value,defaultValue,rangeGrouping="part",showNextDay,showNowButton=true,disableConfirm,disabled,readOnly,
  timeFields,format,use12Hours,step,min,max,disabledMinutes,disabledHours,disabledSeconds,hideDisabledOptions,
  pickerProps,elevation=false,renderExtra,renderActions, onChange,onSelect,onConfirm,onKeyDown,className,...attrs} = props;
  const {t} = useI18n(temporalDefaults);
  const rules = {format,use12Hours,step,min,max,disabledMinutes,disabledHours,disabledSeconds,timeFields,hideDisabledOptions,showNextDay};
  const blocked = Boolean(disabled || readOnly);
  const canInteract = useContext(HostedTimePanel);
  const {
    model, modelSnapshot, modelChanged, draft, setDraft, stageDraft, readDraft,
    confirmationRequired, readConfirmationRequired, clearConfirmation, commitLocal,
  } = useTimePanelModel<RangeValue>(value, defaultValue, sameRange, canInteract !== undefined || props.value !== undefined);
  const [initialized,setInitialized] = useState(false);
  const field = useContext(RangeEndpointContext);
  const { host, popupOwnsConfirm } = useTimePopupActions();
  const [panelIndex,setPanelIndex] = useState(0);
  const active = field?.index ?? panelIndex;
  const activeEndpoint = useRef(active);
  useLayoutEffect(() => {
    activeEndpoint.current = active;
  }, [active]);
  function setActive(index: number) {
    if (canInteract?.() === false) return;
    activeEndpoint.current = index;
    (field?.setIndex ?? setPanelIndex)(index);
  }
  const clock = usePanelClock(!blocked && showNowButton);
  if (!modelChanged && !initialized && !blocked && (draft?.length ?? 0) <= 2) {
    const filled = initialRange(draft,rules);
    if (filled) {
      if (filled !== draft) setDraft(filled);
      setInitialized(true);
    }
  }
  const startWheel = useTimePickerState(draft?.[0] ?? undefined, rules);
  const endWheel = useTimePickerState(draft?.[1] ?? undefined, rules);
  const wheels = [startWheel, endWheel];
  const split = startWheel.columns.length;
  const columns = useMemo(() => [...startWheel.columns, ...endWheel.columns], [startWheel.columns, endWheel.columns]);
  const selected = useMemo(() => [...startWheel.value, ...endWheel.value], [startWheel.value, endWheel.value]);
  const lastWheelSelection = useRef<readonly (string | number)[]>(selected);
  useLayoutEffect(() => {
    lastWheelSelection.current = selected;
  }, [selected]);
  const labels = getTimePickerColumnLabels(rules,t);
  const sides = [t("timeRangeStart"),t("timeRangeEnd")];
  const single = rangeGrouping === "endpoint";
  const visibleSides = single ? [sides[active]] : sides;
  const reversed = isTimeRangeNextDay(toClockValue(draft?.[0],rules),toClockValue(draft?.[1],rules));
  function commit(candidate: RangeValue | undefined) {
    if (canInteract?.() === false) return false;
    const output = getTimeCommitValue(candidate ?? undefined,rules,true);
    if (blocked || !Array.isArray(output)) return false;
    const dates = output.map(v => parseTimeValue(v,rules)!.toDate());
    if (!sameRange(output,model?.map(v => formatTimeValue(v,rules)))) {
      commitLocal(output);
      onChange?.([...output],dates);
    }
    onConfirm?.(output,dates);
    clearConfirmation();
    return true;
  }
  const { publishSelection, confirmSelection } =
    useImmediateTimeCommit(modelSnapshot, () => !!disableConfirm && !readConfirmationRequired(), commit);
  function select(next: (TimeValue | undefined)[], now = false) {
    if (canInteract?.() === false) return false;
    const present = next.filter(v => v != null);
    if (blocked || !present.length || !present.every(v => isFormattedTimeAllowed(v,rules))) return false;
    stageDraft(next, now);
    publishSelection(next, () => {
      onSelect?.(Array.from(next, v => formatTimeValue(v, rules)), Array.from(next, v => parseTimeValue(v, rules)?.toDate()));
    }, !now);
    return true;
  }
    function activate(event: SyntheticEvent<HTMLDivElement>) {
      if (single || blocked) return;
      const wheel = (event.target as HTMLElement).closest('[role="listbox"]');
      if (wheel) {
        const index = Array.from(event.currentTarget.querySelectorAll('[role="listbox"]')).indexOf(wheel);
        if (index >= 0) setActive(index < split ? 0 : 1);
      } else if ("clientX" in event && typeof (event as unknown as MouseEvent).clientX === "number") {
        const rect = event.currentTarget.getBoundingClientRect();
        if (rect.width > 0) {
          const rightHalf = (event as unknown as MouseEvent).clientX - rect.left > rect.width / 2;
          setActive(getComputedStyle(event.currentTarget).direction === "rtl" ? (rightHalf ? 0 : 1) : rightHalf ? 1 : 0);
        }
      }
    }
  const actions: TimeRangePickerActions = {
    canConfirm: !blocked && Array.isArray(getTimeCommitValue(draft ?? undefined,rules,true)),
    value: draft, confirm: () => confirmSelection(readDraft()),
    nowDisabled: blocked || !isFormattedTimeAllowed(clock,rules),
    selectNow: () => {
      const now = formatTimeValue(new Date(),rules);
      if (!showNowButton || !now) return false;
      const next = [...(readDraft() ?? [])];
      next[activeEndpoint.current] = now;
      return select(next,true);
    },
  };
  const showConfirm = !popupOwnsConfirm && (!disableConfirm || confirmationRequired);
  const nowAction = !renderActions && showNowButton && <Button className="mp-temporal-wheel-now__button" variant="text" status="primary" size="sm" aria-label={sides[active] + t("datePickerNowButtonText")}
    disabled={actions.nowDisabled} onClick={actions.selectNow}>{t("datePickerNowButtonText")}</Button>;
  const orderError = reversed && !showNextDay &&
    <p role="alert" className="mp-time-range-picker__order-error">{t("timeRangeOrderError")}</p>;
  const level = elevation === true || !Number.isFinite(elevation) ? 2 : Math.min(24,Math.max(0,Math.round(Number(elevation))));
  const panel = <div {...attrs} ref={ref} className={["mp-time-range-picker",elevation !== false && "mp-elevation--"+level,className].filter(Boolean).join(" ")}
    onKeyDown={event => {onKeyDown?.(event); if (!blocked) navigateTimeColumns(event, ":scope > .mp-time-range-picker__wheel-area > .mp-picker > .mp-picker__columns > [role=listbox]");}}>
    {single ? <RangeEndpointSwitch buttonClassName="mp-time-range-picker__endpoint" labels={sides}
        active={active === 1 ? 1 : 0} disabled={blocked} onActivate={setActive}>
        {index => formatTimeValue(draft?.[index], rules) || "—"}
    </RangeEndpointSwitch> : <RangeTimeCaptions labels={sides} active={active}
      values={sides.map((_, index) => formatTimeValue(draft?.[index], rules) || "—")} />}
    <div className={"mp-time-range-picker__wheel-area" + (nowAction ? " mp-temporal-wheel-with-now" : "")}>
      {!single && (
        <div className="mp-time-range-picker__column-labels" data-temporal-split={split}>
          {sides.map(side => <div key={side} role="group" aria-label={side} className="mp-time-range-picker__units">
            {labels.map((label,i)=><span key={i} className="mp-time-range-picker__column-label">{label}</span>)}
          </div>)}
        </div>
      )}
      <Picker {...wheelPresentation(pickerProps)}
        className={[single ? "mp-time-range-picker__single-wheel" : "mp-time-range-picker__wheel",pickerProps?.className].filter(Boolean).join(" ")} toolbar={false} role="group"
        aria-label={visibleSides.join(" / ")} data-temporal-split={split} data-active-endpoint={single ? undefined : active} columnLabels={visibleSides.flatMap(side => labels.map(label => side+" "+label))}
        columns={single ? wheels[active].columns : columns} value={single ? wheels[active].value : selected} disabled={blocked}
        onFocus={event => { activate(event); pickerProps?.onFocus?.(event); }}
        onPointerDownCapture={event => { activate(event); pickerProps?.onPointerDownCapture?.(event); }}
        onTouchStartCapture={event => { activate(event); pickerProps?.onTouchStartCapture?.(event); }}
        onWheelCapture={event => { activate(event); pickerProps?.onWheelCapture?.(event); }}
        onClickCapture={event => { activate(event); pickerProps?.onClickCapture?.(event); }}
        onChange={values => {
          if (canInteract?.() === false) return;
          const changes = single ? wheels.map((wheel,index)=>index === active ? values : wheel.value)
            : [values.slice(0,split),values.slice(split)];
          if (!single) {
            const previous = lastWheelSelection.current;
            lastWheelSelection.current = values;
            if (changes[1].some((value, index) => value !== previous[split + index])) setActive(1);
            else if (changes[0].some((value, index) => value !== previous[index])) setActive(0);
          }
          const current = readDraft();
          const start = getTimePickerChange(changes[0],rules,current?.[0] ?? undefined);
          const end = getTimePickerChange(changes[1],rules,current?.[1] ?? undefined);
          if (start !== undefined && end !== undefined) select([start,end]);
        }}/>
      {nowAction ? <div className="mp-temporal-wheel-now">{nowAction}</div> : null}
    </div>
    {reversed && showNextDay && <div role="status" className="mp-time-range-picker__next-day">{t("timeRangeNextDay")}</div>}
    {orderError && (host ? host.feedback && createPortal(orderError, host.feedback) : orderError)}
    {renderExtra?.()}
    {(renderActions || showConfirm) && <div className="mp-time-range-picker__actions">
      {renderActions ? renderActions(actions) : <>
        {showConfirm && <Button status="primary" className="mp-time-range-picker__confirm"
          disabled={!actions.canConfirm} onClick={actions.confirm}>{t("pickerConfirmButtonText")}</Button>}
      </>}
    </div>}
  </div>;
  return popupOwnsConfirm ? <TimePopupActionsContext.Provider value={false}>{panel}</TimePopupActionsContext.Provider> : panel;
});
export const TimeRangePicker = withPropsDefaults<TimeRangePickerProps, HTMLDivElement>(PickerControl, timeRangePickerProps);
