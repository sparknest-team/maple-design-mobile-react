"use client";
import { cloneEditorValue } from "../_components/clone-editor-value";
import type { CalendarSummaryRenderers } from "./calendar-summary";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { createPortal } from "react-dom";
import { FieldEditorOutlets } from "../_components/field-editor-outlets";
import { Message, type MessageReturn } from "../message";
import { elevationClass } from "../utils/constants";
import { useI18n } from "../locale-provider/LocaleProvider";
import { scopeDateOptions } from "./date-locale";
import { CalendarPanelContent } from "./CalendarPanelContent";
import {
  useDatePanelTools,
  type DateShortcut,
  type DateShortcutsPosition,
} from "./use-date-panel-tools";
import {
  currentRangeShortcuts,
  formatShortcutSummary,
  isShortcutSelected,
} from "./range-shortcuts";
import { DateShortcuts } from "./DateShortcuts";
import type { DateWheelProps } from "./DateWheel";
import {
  DatePanelActions,
  DatePanelModeSwitch,
  type DateActionScope,
} from "./DatePanelActions";
import type { DateRangeCalendarOptions } from "./calendar-appearance";
import { currentDateValue } from "./date-current";
import { dateWheelDraft } from "./wheel-draft";
import {
  dateEventPayload,
  outputDateValue,
  parseDateValue,
  resolveDateClock,
  type DateValue,
} from "./date-value";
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
export interface DatePanelOptions
  extends
    Omit<DateWheelProps, "dateOnly" | "blocked" | "side" | "onSelect" | "value">,
    DateRangeCalendarOptions,
    CalendarSummaryRenderers {
  abbreviation?: boolean;
  elevation?: boolean | number;
  value?: DateSelection;
  defaultValue?: DateSelection;
  emptyValue?: DateEmptyValue;
  range?: boolean;
  multiple?: boolean;
  interactiveMode?: "scroll" | "page" | "line" | "picker";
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
    popupContainer?: string | HTMLElement | false;
    canInteract?: () => boolean;
    initialEndpoint?: 0 | 1;
  },
) {
  const { language, t } = useI18n();
  const outlets = useContext(FieldEditorOutlets);
  const host = props.hosted ? outlets : undefined;
  const options = scopeDateOptions(props, language, props.dayStartOfWeek ?? 0);
  const period = options.type === "week" || options.type === "quarter";
  const isPeriodPicker =
    !options.showTime &&
    (options.type === "year" ||
      options.type === "month" ||
      options.type === "quarter");
  const quickEnabled = !!(
    options.shortcuts?.length ||
    (!period &&
      props.rangePanel &&
      props.initialEndpoint === undefined &&
      options.showTime)
  );
  const [quickOpen, setQuickOpen] = useState(false);
  const quickOpenRef = useRef(false);
  const quickVisible = quickEnabled && quickOpen;
  const quickItems = () =>
    options.shortcuts?.length
      ? options.shortcuts
      : currentRangeShortcuts(options, t);
  const wheel =
    !options.multiple &&
    (isPeriodPicker ||
      (!period &&
        options.interactiveMode === "picker" &&
        (!options.range || (props.rangePanel && props.rangeGrouping === "endpoint"))));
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
    emptyValue: () =>
      resolveDateEmptyValue(
        options.emptyValue,
        !!(options.range || options.multiple),
      ),
    allowReversedDraft: !!options.range,
    onReset: () => requireConfirmation(false),
    canCommitImmediately: () =>
      options.disableConfirm !== false && !confirmationPending.current,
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
      quickOpenRef.current = false;
      setQuickOpen(false);
      tools.endPreview();
    }
  }, [quickEnabled, quickOpen, tools]);
  const draft = tools.displayValue;
  const [active, setActive] = useState<0 | 1>(props.initialEndpoint ?? 0);
  const [endpointActivation, setEndpointActivation] = useState(0);
  useLayoutEffect(() => {
    if (props.initialEndpoint !== undefined) setActive(props.initialEndpoint);
  }, [props.initialEndpoint]);
  const sequential = props.rangePanel && props.rangeGrouping === "part";
  const selected = selection.draft;
  const awaitingEnd =
    Array.isArray(selected) &&
    !!parseDateValue(selected[0], options) &&
    !parseDateValue(selected[1], options);
  const [prevSequentialState, setPrevSequentialState] = useState<{
    sequential: boolean;
    awaitingEnd: boolean;
  } | null>(null);
  const currentSequential = Boolean(sequential);
  let resolvedActive = active;
  if (
    prevSequentialState === null ||
    prevSequentialState.sequential !== currentSequential ||
    prevSequentialState.awaitingEnd !== awaitingEnd
  ) {
    setPrevSequentialState({ sequential: currentSequential, awaitingEnd });
    if (currentSequential) {
      const nextActive: 0 | 1 = awaitingEnd ? 1 : 0;
      resolvedActive = nextActive;
      if (active !== nextActive) {
        setActive(nextActive);
      }
    }
  }
  const endpoint = resolvedActive;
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

  const orderMessageId = `mp-date-order-${useId()}`;
  const orderMessageRef = useRef<MessageReturn | null>(null);
  const orderErrorText = t(
    options.showTime ? "dateTimeRangeOrderError" : "dateRangeOrderError",
  );
  const showOrderMessage = useCallback(
    (text: string) => {
      orderMessageRef.current = Message.warning({
        id: orderMessageId,
        content: text,
        resetOnUpdate: true,
        popupContainer: props.popupContainer,
      });
    },
    [orderMessageId, props.popupContainer],
  );
  const closeOrderMessage = useCallback(() => {
    orderMessageRef.current?.close();
    orderMessageRef.current = null;
  }, []);
  const isDraftReversed = reversed(selection.draft);
  useEffect(() => {
    if (isDraftReversed) {
      showOrderMessage(orderErrorText);
    } else {
      closeOrderMessage();
    }
  }, [closeOrderMessage, isDraftReversed, orderErrorText, showOrderMessage]);
  useEffect(() => () => closeOrderMessage(), [closeOrderMessage]);

  function selectDraft(next: DateSelection) {
    tools.endPreview();
    const isRev = reversed(next);
    const accepted = isRev
      ? selectForConfirmation(next)
      : selection.select(next, true);
    if (accepted && isRev) {
      showOrderMessage(orderErrorText);
    }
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
    if (!options.range) return current;
    if (!options.showTime || current === undefined) return undefined;
    const nowPoint = parseDateValue(current, options);
    if (!nowPoint) return undefined;
    const currentDraft = selection.currentDraft();
    const existing = Array.isArray(currentDraft)
      ? currentDraft[side]
      : undefined;
    const existingPoint = parseDateValue(existing, options);
    if (existingPoint) {
      const merged = resolveDateClock(
        existingPoint,
        nowPoint.format("HH:mm:ss"),
        options,
      );
      if (!merged) return undefined;
      return edit(outputDateValue(merged.toDate(), options), side, currentDraft);
    }
    return edit(current, side, currentDraft);
  }
  const showNow =
    !options.multiple &&
    (!options.range || Boolean(options.showTime)) &&
    options.showNowButton !== false;
  const nowDisabled =
    !showNow || blocked || !!locks?.[side] || !selection.editable(nowCandidate());
  function selectNow() {
    const candidate = nowCandidate();
    if (
      !showNow ||
      nowDisabled ||
      !selectForConfirmation(candidate)
    )
      return;
    quickOpenRef.current = false;
    setQuickOpen(false);
    if (reversed(candidate)) {
      showOrderMessage(orderErrorText);
    }
    if (!confirmationPending.current) return;
    const current = Array.isArray(candidate) ? candidate[side] : candidate;
    const date = parseDateValue(current, options);
    if (!date) return;
    const unit =
      options.type === "year" ||
      options.type === "month" ||
      options.type === "quarter"
        ? "year"
        : "month";
    const start = date.startOf(unit);
    tools.reveal(
      options.range
        ? [
            outputDateValue(start.toDate(), options),
            outputDateValue(
              start.add(options.type === "year" ? 10 : 1, unit).toDate(),
              options,
            ),
          ]
        : current,
    );
  }
  function closeQuick() {
    if (!quickOpenRef.current) return false;
    tools.endPreview();
    quickOpenRef.current = false;
    setQuickOpen(false);
    return true;
  }
  function openQuick() {
    if (blocked || !quickEnabled || props.canInteract?.() === false) return;
    tools.endPreview();
    quickOpenRef.current = true;
    setQuickOpen(true);
  }
  const isEndpointMode = Boolean(props.rangePanel && props.rangeGrouping === "endpoint");
  const showModeSwitch = isEndpointMode || quickEnabled;
  const endpointLocks = locks
    ? [Boolean(locks[0]), Boolean(locks[1])]
    : [false, false];

  function navigateToEndpoint(index: 0 | 1, fromQuick = false) {
    const targetType = options.type ?? "date";
    const point = parseDateValue(
      Array.isArray(selection.draft) ? selection.draft[index] : selection.draft,
      options,
    );
    if (wheel || !point) return;
    const unit =
      !options.showTime &&
      (targetType === "month" ||
        targetType === "year" ||
        targetType === "quarter")
        ? "year"
        : "month";
    const step = !options.showTime && targetType === "year" ? 10 : 1;
    const start = point.startOf(unit);
    const viewport = [start, start.add(step, unit)].map((v) =>
      outputDateValue(v.toDate(), options),
    );
    if (fromQuick) {
      tools.reveal(viewport);
    } else {
      tools.navigate(viewport);
    }
  }
  function selectEndpoint(index: 0 | 1) {
    if (props.canInteract?.() === false || endpointLocks[index]) return;
    const wasQuick = closeQuick();
    setActive(index);
    setEndpointActivation((rev) => rev + 1);
    navigateToEndpoint(index, wasQuick);
  }
  const modeSwitch = showModeSwitch ? (
    <DatePanelModeSwitch
      showQuick={quickEnabled}
      quickOpen={quickVisible}
      quickDisabled={blocked}
      endpointMode={isEndpointMode}
      activeEndpoint={side}
      locked={endpointLocks}
      onSelectQuick={openQuick}
      onSelectCustom={closeQuick}
      onSelectEndpoint={selectEndpoint}
    />
  ) : null;

  const inlineWheelNow = Boolean(
    props.rangePanel && options.showTime && !props.renderActions,
  );
  const actions = (
    <DatePanelActions
      showNow={showNow && !inlineWheelNow}
      nowDisabled={nowDisabled}
      canConfirm={selection.canConfirm}
      showConfirm={
        !props.hosted &&
        (options.disableConfirm === false || pendingConfirm || quickVisible)
      }
      onSelectNow={selectNow}
      onConfirm={() => {
        if (!props.hosted) selection.commit();
      }}
    >
      {props.renderActions}
    </DatePanelActions>
  );
  return (
    <div
      {...props.rootAttrs}
      ref={props.panelRef}
      className={[
        "mp-date-panel__layout",
        props.hosted
          ? "mp-date-panel__layout--embedded"
          : "mp-date-panel__layout--standalone",
        props.rangePanel && "mp-date-range-picker",
        props.rangePanel &&
          props.rangeGrouping === "part" &&
          "mp-date-range-picker--by-part",
        props.rangePanel && options.showTime && "mp-date-range-picker--with-time",
        options.showTime && !options.multiple && "mp-date-panel__layout--time",
        options.type === "week" && "mp-date-panel__layout--week",
        props.rootAttrs?.className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        className={[
          "mp-date-panel__main",
          elevationClass(options.elevation ?? false),
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {host
          ? host.header && modeSwitch && createPortal(modeSwitch, host.header)
          : modeSwitch && <div className="mp-date-panel__header">{modeSwitch}</div>}
        <div className="mp-date-panel__body">
          {quickVisible ? (
            <div className="mp-date-panel__quick-body">
              <DateShortcuts
                shortcuts={quickItems()}
                describe={(item) => {
                  const candidate = tools.candidate(item);
                  return {
                    disabled: candidate === undefined,
                    selected: isShortcutSelected(candidate, selection.draft, options),
                    summary: formatShortcutSummary(candidate, options),
                  };
                }}
                onPreview={tools.preview}
                onChoose={(index) => {
                  const item = quickItems()[index];
                  if (item) {
                    tools.choose(item);
                  }
                }}
              />
            </div>
          ) : (
            <CalendarPanelContent
              {...options}
              canInteract={props.canInteract}
              endpointActivation={endpointActivation}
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
              wheelNow={
                inlineWheelNow && showNow
                  ? { disabled: nowDisabled, onSelect: selectNow }
                  : undefined
              }
              pickerValue={tools.pickerValue}
              readPickerValue={tools.readPickerValue}
              onNavigate={tools.navigate}
              onSelect={(v) => selectDraft(v)}
            />
          )}
        </div>
        {props.renderExtra &&
          (props.type === "quarter" ? (
            <div className="mp-date-panel__quarter-extra">
              {props.renderExtra()}
            </div>
          ) : (
            props.renderExtra()
          ))}
        {host ? host.actions && createPortal(actions, host.actions) : actions}
      </div>
    </div>
  );
}
