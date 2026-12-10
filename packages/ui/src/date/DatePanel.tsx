"use client";
import { cloneEditorValue } from "../_components/clone-editor-value";
import type { CalendarSummaryRenderers } from "./calendar-summary";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useContext, useRef, useState, type HTMLAttributes, type ReactNode, type Ref } from "react";
import { createPortal } from "react-dom";
import { FieldEditorOutlets } from "../_components/field-editor-outlets";
import { elevationClass } from "../utils/constants";
import { useI18n } from "../locale-provider/LocaleProvider";
import { scopeDateOptions } from "./date-locale";
import { CalendarPanelContent } from "./CalendarPanelContent";
import {
  useDatePanelTools,
  type DateShortcut,
  type DateShortcutsPosition,
} from "./use-date-panel-tools";
import { currentRangeShortcuts } from "./range-shortcuts";
import { DateShortcuts } from "./DateShortcuts";
import type { DateWheelProps } from "./DateWheel";
import { DatePanelActions, DateQuickButton, type DateActionScope } from "./DatePanelActions";
import type { DateRangeCalendarOptions } from "./calendar-appearance";
import { currentDateValue } from "./date-current";
import { dateWheelDraft } from "./wheel-draft";
import { dateEventPayload, outputDateValue, parseDateValue, type DateValue } from "./date-value";
import {
  resolveDateEmptyValue,
  type DateEmptyValue,
  sameDateInput,
  useDateSelection,
  type DateSelection,
} from "./use-date-selection";
export type DateEventPayload = ReturnType<typeof dateEventPayload>;
export type DateChangeArgs = [
  value: DateSelection,
  dates: DateEventPayload["dates"],
  texts: DateEventPayload["texts"],
];
type WheelEvent = (...args: DateChangeArgs) => void;
export interface DatePanelOptions extends Omit<
  DateWheelProps,
  "dateOnly" | "blocked" | "side" | "onSelect" | "value"
>, DateRangeCalendarOptions, CalendarSummaryRenderers {
  abbreviation?: boolean;
  elevation?: boolean | number;
  value?: DateSelection;
  defaultValue?: DateSelection;
  emptyValue?: DateEmptyValue;
  range?: boolean;
  multiple?: boolean;
  presentation?: "calendarPicker" | "calendar" | "picker";
  interactiveMode?: "page" | "line" | "scroll";
  useVirtualScroll?: boolean;

  dayStartOfWeek?: number;
  showCurrent?: boolean;
  pickerValue?: DateSelection;
  defaultPickerValue?: DateSelection;
  shortcuts?: readonly DateShortcut[];
  shortcutsPosition?: DateShortcutsPosition;
  previewShortcut?: boolean;
  onPickerValueUpdate?: (value: DateSelection) => void;
  onPickerValueChange?: WheelEvent;
  onSelectShortcut?: (shortcut: DateShortcut) => void;
  readonly?: boolean;
  disabled?: boolean | boolean[];
  disableConfirm?: boolean;
  showNowButton?: boolean;
  onSelect?: WheelEvent;
  onValueChange?: (value: DateSelection) => void;
  onChange?: WheelEvent;
  onConfirm?: WheelEvent;
  renderExtra?: () => ReactNode;
  renderActions?: (scope: DateActionScope) => ReactNode;
  onDraftInitialize?: (value: DateSelection) => void;
}
export function DatePanel(
  props: DatePanelOptions & {
    panelRef?: Ref<HTMLDivElement>;
    rootAttrs?: HTMLAttributes<HTMLDivElement>;
    rangePanel?: boolean;
    rangeGrouping?: "endpoint" | "part";
    exchangeTime?: boolean;
    hosted?: boolean;
    canInteract?: () => boolean;
    initialEndpoint?: 0 | 1;
  },
) {
  const { language, t } = useI18n();
  const outlets = useContext(FieldEditorOutlets);
  const host = props.hosted ? outlets : undefined;
  const options = scopeDateOptions(props, language, props.dayStartOfWeek ?? 0);
  const period = options.type === "week" || options.type === "quarter";
  const quickEnabled = !!(
    options.shortcuts?.length || !period && props.rangePanel &&
    props.initialEndpoint === undefined &&
    options.showTime
  );
  const [quickOpen, setQuickOpen] = useState(false);
  const quickVisible = quickEnabled && quickOpen;
  const quickItems = () =>
    options.shortcuts?.length
      ? options.shortcuts
      : currentRangeShortcuts(options, t);
  const wheel = !period && options.presentation === "picker" && !options.multiple &&
    (!options.range || (props.rangePanel && props.rangeGrouping === "endpoint"));
  const [local, setLocal] = useState<DateSelection>(() => options.defaultValue);
  const controlled = Object.hasOwn(options, "value"),
    value = controlled ? options.value : local;
  const locks = Array.isArray(options.disabled) ? options.disabled : undefined;
  const blocked =
    !!options.readonly ||
    (locks ? locks.every(Boolean) : options.disabled === true);
  function emit(event: WheelEvent | undefined, v: DateSelection) {
    if (!event) return;
    const { dates, texts } = dateEventPayload(v, options);
    event(v, dates, texts);
  }
  const [pendingConfirm, setPendingConfirm] = useState(false);
  // A selection listener can choose another date before the footer updates.
  const confirmationPending = useRef(false);
  function requireConfirmation(required: boolean) {
    confirmationPending.current = required;
    setPendingConfirm(required);
  }
  const selection = useDateSelection({
    value,
    rules: options,
    canInteract: props.canInteract,
    range: options.range,
    multiple: options.multiple,
    blocked,
    disabledParts: locks,
    emptyValue: () => resolveDateEmptyValue(options.emptyValue, !!(options.range || options.multiple)),
    allowReversedDraft: !!options.range,
    onReset: () => requireConfirmation(false),
    canCommitImmediately: () => options.disableConfirm !== false && !confirmationPending.current,
    onSelect: (v) => emit(options.onSelect, v),
    onCommit: (v) => {
      if (!controlled) setLocal(v);
      options.onValueChange?.(cloneEditorValue(v));
      emit(options.onChange, v);
    },
    onConfirm: (v) => {
      requireConfirmation(false);
      emit(options.onConfirm, v);
    },
  });
  function selectForConfirmation(next: DateSelection) {
    const previous = confirmationPending.current;
    requireConfirmation(true);
    if (selection.select(next)) return true;
    requireConfirmation(previous);
    return false;
  }
  const partialRange = useRef<
    { model: DateSelection; draft: DateSelection } | undefined
  >(undefined);
  useLayoutEffect(() => {
    if (blocked || !wheel) return;
    const current = selection.currentDraft();
    // A user-picked start remains incomplete until the end is chosen.
    const partial = partialRange.current;
    if (
      partial &&
      sameDateInput(partial.model, value) &&
      sameDateInput(partial.draft, current)
    )
      return;
    partialRange.current = undefined;
    const next = dateWheelDraft(current, options, !!options.range);
    if (next !== current && selection.initialize(next))
      options.onDraftInitialize?.(next);
  });
  const tools = useDatePanelTools({
    ...options,
    blocked,
    canInteract: props.canInteract,
    value: selection.draft,
    valid: selection.valid,
    select: selectForConfirmation,
    onShortcut: (s) => options.onSelectShortcut?.(s),
    onNavigate: (value) => {
      options.onPickerValueUpdate?.(cloneEditorValue(value));
      emit(options.onPickerValueChange, value);
    },
  });
  useLayoutEffect(() => {
    if (quickOpen && !quickEnabled) {
      setQuickOpen(false);
      tools.endPreview();
    }
  }, [quickEnabled, quickOpen, tools]);
  const draft = tools.displayValue;
  const [active, setActive] = useState<0 | 1>(props.initialEndpoint ?? 0);
  const [timeView, setTimeView] = useState(false);
  if (timeView && !options.showTime) setTimeView(false);
  useLayoutEffect(() => {
    if (props.initialEndpoint !== undefined) setActive(props.initialEndpoint);
  }, [props.initialEndpoint]);
  const sequential = props.rangePanel && props.rangeGrouping === "part" && !period && !timeView;
  const selected = selection.draft;
  const awaitingEnd = Array.isArray(selected) &&
    !!parseDateValue(selected[0], options) && !parseDateValue(selected[1], options);
  const endpoint = sequential ? (awaitingEnd ? 1 : 0) : active;
  const side =
    locks?.[endpoint] && !locks?.[endpoint === 0 ? 1 : 0]
      ? endpoint === 0
        ? 1
        : 0
      : endpoint;
  function edit(v: DateValue, index: number, base: DateSelection = draft) {
    if (!options.range) return v;
    const next = Array.isArray(base) ? [...base] : [undefined, undefined];
    next[index] = v;
    return next;
  }
  function reversed(candidate: DateSelection) {
    if (!options.range || !Array.isArray(candidate) || candidate.length !== 2)
      return false;
    const start = parseDateValue(candidate[0], options);
    const end = parseDateValue(candidate[1], options);
    return !!start && !!end && start.valueOf() > end.valueOf();
  }
  function selectDraft(next: DateSelection) {
    tools.endPreview();
    const accepted = reversed(next)
      ? selectForConfirmation(next)
      : selection.select(next, true);
    if (accepted && sameDateInput(selection.currentDraft(), next)) {
      partialRange.current =
        wheel && options.range && Array.isArray(next) && next.length === 1
          ? { model: value, draft: next }
          : undefined;
    }
    return accepted;
  }
  function nowCandidate() {
    const current = currentDateValue({ ...options, format: undefined });
    return current === undefined ? undefined : edit(current, side, selection.currentDraft());
  }
  const nowDisabled = blocked || !!locks?.[side] || !selection.editable(nowCandidate());
  function selectNow() {
    const candidate = nowCandidate();
    if (options.multiple || options.showNowButton === false || nowDisabled || !selectForConfirmation(candidate)) return;
    setQuickOpen(false);
    if (!confirmationPending.current) return;
    const current = Array.isArray(candidate) ? candidate[side] : candidate;
    const date = parseDateValue(current, options);
    if (!date) return;
    const unit = options.type === "year" || options.type === "month" || options.type === "quarter" ? "year" : "month";
    const start = date.startOf(unit);
    tools.reveal(options.range ? [
      outputDateValue(start.toDate(), options),
      outputDateValue(start.add(1, unit).toDate(), options),
    ] : current);
  }
  const rangeContent = props.rangePanel && !period;
  const rangeFooter = rangeContent && options.showTime;
  function closeQuick() {
    if (!quickVisible) return;
    tools.endPreview();
    setQuickOpen(false);
  }
  function toggleQuick() {
    if (blocked || props.canInteract?.() === false) return;
    tools.endPreview();
    setQuickOpen(open => !open);
  }
  const shortcuts = quickVisible && (
    <DateShortcuts shortcuts={quickItems()} disabled={item => tools.candidate(item) === undefined}
      onPreview={tools.preview} onChoose={index => {
        const item = quickItems()[index];
        if (item && tools.choose(item)) {
          setQuickOpen(false);
          setTimeView(false);
        }
      }} />
  );
  const orderError = reversed(selection.draft) && (
    <p role="alert" className="mp-date-panel__order-error">
      {t(options.showTime ? "dateTimeRangeOrderError" : "dateRangeOrderError")}
    </p>
  );
  const orderInRangeFooter = rangeFooter && !host;
  const actions = <DatePanelActions
    showNow={!options.multiple && options.showNowButton !== false}
    nowDisabled={nowDisabled}
    canConfirm={selection.canConfirm}
    showConfirm={!props.hosted && (options.disableConfirm === false || pendingConfirm || quickVisible)}
    showQuick={quickEnabled && !rangeFooter}
    quickOpen={quickVisible}
    quickDisabled={blocked}
    onToggleQuick={toggleQuick}
    onSelectNow={selectNow}
    onConfirm={() => { if (!props.hosted) selection.commit(); }}
  >{props.renderActions}</DatePanelActions>;
  return (
    <div
      {...props.rootAttrs}
      ref={props.panelRef}
      className={[
        "mp-date-panel__layout", props.hosted ? "mp-date-panel__layout--embedded" : "mp-date-panel__layout--standalone",
        props.rangePanel && "mp-date-range-picker",
        options.showTime && !period && !options.multiple && "mp-date-panel__layout--time",
        props.rootAttrs?.className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={["mp-date-panel__main", elevationClass(options.elevation ?? false)].filter(Boolean).join(" ")}>
        <div className="mp-date-panel__body">
          {quickVisible && !rangeContent ? shortcuts : (
            <CalendarPanelContent
              {...options}
              timeView={timeView}
              canInteract={props.canInteract}
              onTimeViewChange={showTime => {
                if (showTime) setActive(side);
                setTimeView(showTime);
              }}
              shortcutPanel={shortcuts}
              onCloseQuick={closeQuick}
              footerTools={rangeFooter && <>
                {quickEnabled && <DateQuickButton open={quickVisible} disabled={blocked} onClick={toggleQuick} />}
                {orderInRangeFooter && orderError}
              </>}
              draftValue={selection.draft}
              value={draft}
              readValue={() => {
                const current = selection.currentDraft();
                return sameDateInput(current, selection.draft) ? draft : current;
              }}
              locks={locks}
              rangePanel={props.rangePanel}
              dateWheel={wheel}
              endpointEditor={
                props.rangePanel && props.initialEndpoint !== undefined
              }
              activeEndpoint={side}
              onActiveEndpoint={setActive}
              blocked={blocked}
              pickerValue={tools.pickerValue}
              readPickerValue={tools.readPickerValue}
              onNavigate={quickVisible ? tools.reveal : tools.navigate}
              onSelect={(v) => {
                return selectDraft(v);
              }}
            />
          )}
        </div>
        {props.renderExtra && (props.type === "quarter"
          ? <div className="mp-date-panel__quarter-extra">{props.renderExtra()}</div>
          : props.renderExtra())}
        {!orderInRangeFooter && orderError && (host ? host.feedback && createPortal(orderError, host.feedback) : orderError)}
        {host ? host.actions && createPortal(actions, host.actions) : actions}
      </div>
    </div>
  );
}
