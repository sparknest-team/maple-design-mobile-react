"use client";
import { IconCalendar } from "@maple-design/icons-react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useDirectPickerOpen } from "../_components/picker-field/use-direct-picker-open";
import { fieldReadClass } from "../_components/field-edit-mode";
import { isFieldBodyClick } from "../_components/picker-field/open-trigger";
import type { CalendarSummaryRenderers } from "./calendar-summary";
import { fieldsetDisablesControl } from "../_utils/use-fieldset-disabled";
import type { InputFormAttributes } from "../_utils/input-form-attributes";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { dateProps } from "./props";
import { dateRangeProps } from "../date-range/props";
import {
  Fragment,
  forwardRef,
  useContext,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type InputHTMLAttributes,
  type Ref,
  type ReactNode,
} from "react";
import { InputGroupContext } from "../input/context";
import { InternalTrigger } from "../trigger/Trigger";
import { InputPendingFeedback } from "../input/InputEditor";
import { InputFeedback } from "../input/InputFeedback";
import {
  FieldEditor,
  type FieldEditorHandle,
  type EditorOptions,
  type CommitGuard,
} from "../_components/FieldEditor";
import { cloneEditorValue } from "../_components/clone-editor-value";
import { preservesLockedDateEndpoints, sameDateInput } from "./use-date-selection";
import { FieldDecorator } from "../_components/FieldDecorator";
import { FieldClearButton } from "../_components/FieldClearButton";
import type { InputProps } from "../input/props";
import { useRangeFieldLabel, useFieldEmptyValues, useFormField, mergeDescription } from "../form/context";
import { useI18n } from "../locale-provider/LocaleProvider";
import {
  DatePicker,
  DateRangePicker,
  splitDateProps,
  FieldPanel,
  type DatePickerProps,
  type DatePickerOptions,
  type DateRangePickerOptions,
  type DateRangeCalendarOptions,
} from "./DatePicker";
import { scopeDateOptions } from "./date-locale";
import {
  dateEventPayload,
  formatDateValue,
  outputDateValue,
  parseDateText,
  sameDateSelection,
} from "./date-value";
import { isDateSelectionValid } from "./date-rules";
import { calendarAppearance } from "./calendar-appearance";
import { datePopupPresentationOptions, datePresentationOptions, type DatePopupOptions } from "./presentation-options";
import { resolveDateEmptyValue, type DateSelection } from "./use-date-selection";

type NativeInput = InputHTMLAttributes<HTMLInputElement>;
type Decoration = Pick<
  InputProps,
  | "size"
  | "variant"
  | "status"
  | "hint"
  | "loadingMode"
  | "loading"
  | "prefix"
  | "suffix"
>;
export interface DateInstance {
  focus(index?: number): void;
  blur(): void;
}
export type DateRangeInstance = DateInstance;
export interface DateSuffixIconScope {
  focus: boolean;
  popupOpen: boolean;
}
export interface DateProps
  extends
    Omit<DatePickerProps, "placeholder" | "prefix" | "onConfirm" | "hint">,
    InputFormAttributes, Decoration {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  popupProps?: DatePopupOptions;
  popupContainer?: DatePopupOptions["popupContainer"];
  readOnly?: boolean;
  editMode?: EditorOptions<DateSelection>["editMode"];
  readPretty?: boolean;
  emptyText?: string;
  emptyValues?: readonly unknown[];
  beforeCommit?: CommitGuard<DateSelection>;
  renderRead?: (scope: { value: DateSelection; text: string }) => ReactNode;
  inputEditable?: boolean;
  clearable?: boolean;
  onClear?: () => void;
  renderSelected?: () => ReactNode;
  renderClearIcon?: InputProps["renderClearIcon"];
  renderSuffixIcon?: (scope: DateSuffixIconScope) => ReactNode;
  placeholder?: string;
  separator?: string;
  openTriggerTarget?: "field" | "icon";
  datePickerProps?: DatePickerOptions;
}
export interface DateRangeProps extends Omit<
  DateProps,
  "placeholder" | "multiple" | "datePickerProps" | keyof CalendarSummaryRenderers
> {
  rangeGrouping?: "endpoint" | "part";
  exchangeTime?: boolean;
  placeholder?: string | readonly string[];
  renderSeparator?: () => ReactNode;
  dateRangePickerProps?: DateRangePickerOptions;
  datePickerProps?: DateRangeCalendarOptions;
}

function Field({
  props,
  range,
  instanceRef,
}: {
  props: DateProps | DateRangeProps;
  range: boolean;
  instanceRef: Ref<DateInstance>;
}) {
  const {
    editMode,
    readPretty,
    emptyText,
    emptyValue,
    emptyValues,
    beforeCommit,
    renderRead,
    open: controlledOpen,
    defaultOpen,
    onOpenChange,
    onValueChange,
    popupProps,
    popupContainer,
    inputEditable = true,
    clearable = true,
    onClear,
    renderSelected,
    renderClearIcon,
    renderSuffixIcon,
    openTriggerTarget = "field",
    placeholder,
    separator,
    readOnly,
    size,
    variant,
    status,
    hint,
    loadingMode,
    loading,
    prefix,
    suffix,
    ...rest
  } = props;
  const { datePickerProps, dateRangePickerProps, renderSeparator, rangeGrouping, exchangeTime, ...common } =
    rest as typeof rest &
      Pick<DateProps, "datePickerProps"> &
      Pick<DateRangeProps, "dateRangePickerProps" | "renderSeparator" | "rangeGrouping" | "exchangeTime">;
  const { rootProps, panelProps } = splitDateProps(common);
  const panelOptions = range ? dateRangePickerProps : datePickerProps;
  const dayStartOfWeek = Object.hasOwn(panelProps, "dayStartOfWeek")
    ? panelProps.dayStartOfWeek
    : panelOptions?.dayStartOfWeek;
  const { className, style, id, onFocus, onBlur, onClick, inputAttrs: _removedInputAttrs, ...attrs } =
    rootProps as typeof rootProps & { inputAttrs?: unknown };
  const { settings, controlId } = useFormField(id);
  const group = useContext(InputGroupContext);
  useFieldEmptyValues(settings, emptyValues);
  const resolvedSize = size ?? group?.size ?? settings.size ?? "md";
  const resolvedVariant = variant ?? group?.variant ?? "outline";
  const fieldStatus = status ?? group?.status ?? settings.status;
  const rangeLabel = useRangeFieldLabel(controlId);
  const groupLabel = range && !renderSelected ? rangeLabel : undefined;
  const { language: locale, t } = useI18n();
  const options = scopeDateOptions(
    { ...panelProps, dayStartOfWeek },
    locale,
    dayStartOfWeek ?? 0,
  );
  const [local, setLocal] = useState<DateSelection>(props.defaultValue);
  const controlled = Object.hasOwn(props, "value"),
    value = controlled ? props.value : local;
  const readonly = readOnly ?? props.readonly ?? group?.readOnly ?? settings.readOnly ?? false;
  const disabled = props.disabled ?? group?.disabled ?? settings.disabled ?? false;
  const locks = [0, 1].map((i) =>
    Array.isArray(disabled) ? !!disabled[i] : !!disabled,
  );
  const blocked = (range ? locks.every(Boolean) : locks[0]) || readonly;
  const mode = editMode ?? settings.editMode ?? "direct";
  const pretty = readPretty ?? settings.readPretty;
  const { open, setOpen, setReference, disabledByFieldset, canInteract: canInteractDirect } = useDirectPickerOpen(
    controlledOpen, defaultOpen, blocked || Boolean(pretty), onOpenChange, mode === "direct",
  );
  const editor = useRef<FieldEditorHandle>(null);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const rangeReferences = useRef<(HTMLSpanElement | null)[]>([]);
  const openButton = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState<0 | 1>(0);
  const popupId = useId();
  const [focused, setFocused] = useState(false);
  const composing = useRef(false);
  useLayoutEffect(() => {
    if (disabledByFieldset) composing.current = false;
  }, [disabledByFieldset]);
  useImperativeHandle(instanceRef, () => ({
    focus(index = 0) {
      if (pretty) return;
      if (mode !== "direct") {
        if (!range || blocked) {
          editor.current?.focus();
          return;
        }
        const endpoint = index === 1 ? 1 : 0;
        const other = endpoint === 0 ? 1 : 0;
        const target = locks[endpoint] ? other : endpoint;
        setActive(target);
        editor.current?.focus(rangeReferences.current[target] ?? undefined);
        return;
      }
      if (renderSelected) {
        if (!openButton.current || openButton.current.disabled) return;
        if (range) {
          const endpoint = index === 1 ? 1 : 0;
          const other = endpoint === 0 ? 1 : 0;
          setActive(locks[endpoint] ? other : endpoint);
        }
        openButton.current.focus();
        return;
      }
      const input = inputs.current[index];
      (input && !input.disabled
        ? input
        : inputs.current.find((el) => el && !el.disabled)
      )?.focus();
    },
    blur() {
      if (mode !== "direct") {
        editor.current?.blur();
        return;
      }
      openButton.current?.blur();
      inputs.current.forEach((el) => el?.blur());
      setOpen(false);
    },
  }));
  const editable =
    inputEditable &&
    !readonly &&
    !panelProps.multiple &&
    typeof props.format !== "function";
  const emptyPolicy = emptyValues ??
    settings.emptyValues ?? [null, undefined, ""];
  function isEmpty(candidate: DateSelection) {
    return (
      emptyPolicy.includes(candidate) ||
      (Array.isArray(candidate) && candidate.length === 0)
    );
  }
  const empty = isEmpty(value);
  const parts = empty ? [] : Array.isArray(value) ? value : [value];
  const texts = range
    ? [0, 1].map((i) => formatDateValue(parts[i], options))
    : [
        parts
          .map((v) => formatDateValue(v, options))
          .filter(Boolean)
          .join(separator ?? ", "),
      ];
  const revision = JSON.stringify([
    texts,
    editable,
    locks,
    disabledByFieldset,
    props.valueFormat,
    props.timeZone,
    locale,
    props.type,
  ]);
  const [draft, setDraft] = useState<{
    revision: string;
    texts: string[];
  } | null>(null);
  if (draft && draft.revision !== revision) setDraft(null);
  const display = draft?.revision === revision ? draft.texts : texts;
  function change(next: DateSelection) {
    if ((mode === "direct" && !canInteractDirect()) || sameDateSelection(next, value, options)) return;
    if (!controlled) setLocal(next);
    const { dates, texts } = dateEventPayload(next, options);
    onValueChange?.(cloneEditorValue(next));
    props.onChange?.(next, dates, texts);
    settings.notify?.("change");
  }
  const committedInput = useRef<{
    value: DateSelection;
    revision: string;
    publish: (next: DateSelection, index: number, close: boolean) => boolean;
    clear: (next: DateSelection) => void;
  } | null>(null);
  useLayoutEffect(() => {
    committedInput.current = {
      value,
      revision,
      publish(next, index, close) {
        if (mode !== "direct" || !editable || locks[index] || !canInteractDirect() ||
            (range && !preservesLockedDateEndpoints(next, value, locks, options)) ||
            !isDateSelectionValid(next, options, range)) return false;
        change(next);
        if (close) setOpen(false);
        return true;
      },
      clear(next) {
        if (mode !== "direct" || !clearable || locks.some(Boolean) || !canInteractDirect()) return;
        setDraft(null);
        change(cloneEditorValue(next));
        setOpen(false);
        onClear?.();
        settings.notify?.("clear");
      },
    };
    return () => { committedInput.current = null; };
  });
  function currentInput(previousValue: DateSelection) {
    const current = committedInput.current;
    return current?.revision === revision && sameDateInput(current.value, previousValue) ? current : null;
  }
  function editText(index: number, text: string) {
    if (!editable || locks[index] || !canInteractDirect()) return;
    const next = [...display];
    next[index] = text;
    setDraft({ revision, texts: next });
  }
  function commit(index: number, close = true) {
    if (
      !draft ||
      !canInteractDirect() ||
      draft.revision !== revision ||
      composing.current ||
      !editable ||
      locks[index]
    )
      return;
    setDraft(null);
    const parsed = display.map((text, i) => {
      if (text === texts[i] || locks[i]) return parts[i];
      const date = parseDateText(text, options);
      return date && outputDateValue(date.toDate(), options);
    });
    const next = range ? parsed : parsed[0];
    if (!isDateSelectionValid(next, options, range)) return;
    const previousValue = cloneEditorValue(value);
    const { dates, texts: labels } = dateEventPayload(next, options);
    props.onSelect?.(cloneEditorValue(next), dates, labels);
    return currentInput(previousValue)?.publish(next, index, close) ?? false;
  }
  function openFromField(index: number) {
    if (!canInteractDirect()) return;
    if (commit(index, false) !== false) setOpen(true);
  }
  const hints =
    placeholder ??
    (range ? [t("rangeStartPlaceholder"), t("rangeEndPlaceholder")] : "");
  const placeholders = typeof hints === "string" ? [hints, hints] : [hints[0] ?? "", hints[1] ?? ""];
  const editorPanelProps = {
    ...datePresentationOptions(panelOptions),
    ...panelProps,
    ...(range ? {
      ...calendarAppearance(dateRangePickerProps?.datePickerProps),
      ...calendarAppearance(datePickerProps),
    } : {}),
    pickerProps: { ...panelOptions?.pickerProps, ...panelProps.pickerProps },
  };
  const formattedText = empty
    ? ""
    : texts.filter(Boolean).join(separator ?? (range ? " ~ " : ", "));
  const summary = empty
    ? (emptyText ?? settings.emptyText ?? "-")
    : formattedText;
  const label = attrs["aria-label"];
  const labelledBy = attrs["aria-labelledby"] ?? settings.labelId;
  const description = mergeDescription(
    attrs["aria-describedby"],
    settings.descriptionId,
  );
  if (pretty)
    return (
      <div
        {...rootProps}
        id={controlId}
        aria-label={label}
        aria-labelledby={labelledBy}
        aria-describedby={description}
        className={fieldReadClass(resolvedSize, settings.size, className)}
      >
        {renderRead ? renderRead({ value, text: summary }) : summary}
      </div>
    );
  const showHint = !(settings.hasOuterLabel ?? settings.labelId) && Boolean(hint ?? group?.hint);
  if (mode !== "direct") {
    const dateBase = range ? "mp-date-range-picker" : "mp-date-picker";
    return (
      <div className={[dateBase, `${dateBase}--${mode}`, "mp-field-presentation-host", className].filter(Boolean).join(" ")} style={style}>
        <FieldEditor<DateSelection>
          editorRef={editor}
          showAuxiliaryActions
          showAuxiliaryFeedback
          id={controlId}
          referenceLoading={loading} referenceFeedback={<InputPendingFeedback/>}
          options={{
            editMode: mode,
            size: resolvedSize,
            openTriggerTarget,
            open: controlledOpen,
            defaultOpen,
            onOpenChange,
            popupContainer,
            beforeCommit,
            placeholder: range ? (typeof placeholder === "string" ? placeholder || t("dateRangePlaceholder") : undefined) : (typeof placeholder === "string" ? placeholder : t("datePickerHint")),
            "aria-label": label,
            "aria-labelledby": labelledBy,
            "aria-describedby": description,
          }}
          value={value}
          copyValue={cloneEditorValue}
          equal={sameDateInput}
          text={formattedText}
          renderReference={range ? ({open, pending, disabledByFieldset, panelId, mountRef, activate, clearReference}) => {
            const single = !open && !texts.some(Boolean) && !Array.isArray(placeholder);
            const indexes = single ? [locks[0] && !locks[1] ? 1 : 0] : [0, 1];
            const prompt = typeof placeholder === "string" ? placeholder : t("dateRangePlaceholder");
            const prompts = Array.isArray(placeholder) ? placeholder : [t("dateRangeStart"), t("dateRangeEnd")];
            const iconOnly = openTriggerTarget === "icon";
            function openReference(target: HTMLElement) {
              if (open || blocked || pending || fieldsetDisablesControl(target)) return;
              const endpoint = target.dataset.rangeEndpoint;
              if (endpoint === "0" || endpoint === "1") setActive(endpoint === "1" ? 1 : 0);
              activate(target);
            }
            return <div role="group" aria-label={label} aria-labelledby={labelledBy} aria-describedby={description}
              onFocus={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) { setFocused(true); onFocus?.(event); } }}
              onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) { setFocused(false); onBlur?.(event); } }}
              onClick={event => {
                if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
                onClick?.(event);
                if (event.defaultPrevented || blocked || pending) return;
                const target = (event.target as Element).closest<HTMLElement>("[data-field-open-trigger]");
                if (target && event.currentTarget.contains(target)) openReference(target);
                else if (isFieldBodyClick(event.target, openTriggerTarget)) {
                  const first = event.currentTarget.querySelector<HTMLElement>(renderSelected
                    ? 'button[data-field-open-trigger]'
                    : '[role="button"][tabindex="0"]');
                  if (first) openReference(first);
                }
              }}>
              <FieldDecorator decorativeHint className="mp-picker-field mp-picker-field--text-reference mp-date-range" id={controlId}
              size={resolvedSize} variant="outline" status={fieldStatus} hint={showHint} placeholder={prompt}
              prefix={prefix} suffix={<>
                {clearReference && <FieldClearButton label={t("common.clear")} renderIcon={renderClearIcon} onClear={event => {
                  clearReference(event);
                  onClear?.();
                }} />}
                <button ref={mountRef} type="button" className="mp-picker-field__open-trigger" id={renderSelected ? controlId : undefined}
                  aria-label={renderSelected ? label ?? t("pickerTitle") : t("pickerTitle")}
                  aria-labelledby={renderSelected ? labelledBy : undefined} aria-describedby={renderSelected ? description : undefined}
                  aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? panelId : undefined}
                  disabled={blocked || pending} data-field-open-trigger="">
                  <span aria-hidden="true">›</span>
                </button>{suffix}<InputFeedback status={settings.feedbackStatus} />
              </>}
              disabled={disabledByFieldset || locks.every(Boolean)} readOnly={readonly} loading={loading} loadingMode={loadingMode}
              filled={texts.some(Boolean)} focused={focused} composing={false}>
              <span className="mp-picker-field__controls">
                {renderSelected ? renderSelected() : indexes.map((index, position) => {
                  const disabled = disabledByFieldset || !!locks[index] || pending;
                  const unavailable = disabled || readonly;
                  return <Fragment key={index}>
                    {position > 0 && <span className="mp-picker-field__separator">{renderSeparator ? renderSeparator() : separator ?? " ~ "}</span>}
                    <span id={index ? controlId + "-1" : controlId} role={iconOnly ? undefined : "button"}
                      ref={node => { rangeReferences.current[index] = node; }}
                      data-range-endpoint={index}
                      className={"mp-picker-field__reference-text" + (texts[index] ? "" : " mp-picker-field__reference-text--placeholder")}
                      tabIndex={disabled ? undefined : 0} aria-disabled={unavailable || undefined}
                      aria-label={index === 0 || single ? label : undefined} aria-describedby={description}
                      aria-invalid={fieldStatus === "danger" ? true : attrs["aria-invalid"]} aria-haspopup={iconOnly ? undefined : "dialog"}
                      aria-expanded={iconOnly ? undefined : open} aria-controls={open && !iconOnly ? panelId : undefined}
                      data-field-open-trigger={!iconOnly && !unavailable ? "" : undefined}
                      onKeyDown={event => {
                        if (unavailable || event.defaultPrevented || event.repeat || event.nativeEvent.isComposing ||
                            event.keyCode === 229 || !["Enter", " ", "ArrowDown", "F2"].includes(event.key)) return;
                        event.preventDefault();
                        openReference(event.currentTarget);
                      }}>
                      {texts[index] || (!showHint && (single ? prompt : prompts[index]))}
                    </span>
                  </Fragment>;
                })}
              </span>
            </FieldDecorator></div>;
          } : undefined}
          blocked={blocked}
          valid={(next) =>
            (!range || preservesLockedDateEndpoints(next, value, locks, options)) &&
            ((isEmpty(next) && !sameDateInput(next, value)) ||
              isDateSelectionValid(next, options, range, options.multiple))
          }
          showReferenceClear={!empty}
          clear={
            clearable && !locks.some(Boolean)
              ? () =>
                  resolveDateEmptyValue(emptyValue, range)
              : undefined
          }
          confirmOncePerSelection
          publish={(next) => change(next)}
          publishShortcut={(next) => change(next)}
          renderField={(draft, update, pending, _confirm, _error, _select, _actions, _readDraft, canInteract) => (
            <FieldPanel hosted canInteract={canInteract}
              popupContainer={popupContainer}
              rangeField={range}
              initialEndpoint={active}
              rangeGrouping={rangeGrouping}
              exchangeTime={exchangeTime ?? dateRangePickerProps?.exchangeTime}
              {...editorPanelProps}
              value={isEmpty(draft) ? undefined : draft}
              disabled={pending || disabled}
              readonly={readonly}
              disableConfirm
              onChange={undefined}
              onSelect={(next, dates, texts) => {
                update(next);
                props.onSelect?.(next, dates, texts);
              }}
            />
          )}
        />
      </div>
    );
  }
  const popupOptions = datePopupPresentationOptions(popupProps);
  const popup = (
    <div
      id={popupId}
      role="dialog"
      aria-label={t("pickerTitle")}
      className="mp-date-field-panel"
    >
      {open && (
        <FieldPanel
          canInteract={canInteractDirect}
          popupContainer={popupContainer ?? popupOptions.popupContainer}
          rangeField={range}
          initialEndpoint={active}
          rangeGrouping={rangeGrouping}
          exchangeTime={exchangeTime ?? dateRangePickerProps?.exchangeTime}
          {...editorPanelProps}
          value={empty ? undefined : value}
          disabled={disabled}
          readonly={readonly}
          disableConfirm={props.disableConfirm ?? false}
          onChange={change}
          onConfirm={() => setOpen(false)}
        />
      )}
    </div>
  );
  return (
    <InternalTrigger
      {...popupOptions}
      trigger="manual"
      fitPopupHeight=".mp-date-panel__body"
      placement={popupOptions.placement ?? "bottom-start"}
      popupClass={["mp-date-field-popover", popupOptions.popupClass]}
      popupContainer={popupContainer ?? popupOptions.popupContainer}
      open={open}
      disabled={blocked || disabledByFieldset}
      onOpenChange={setOpen}
      content={popup}
    >
      <div
        ref={setReference}
        className={className}
        style={style}
        onFocus={(event) => {
          if (event.currentTarget.contains(event.relatedTarget as Node)) return;
          if (renderSelected) {
            setFocused(true);
            settings.notify?.("focus");
          }
          onFocus?.(event);
        }}
        onBlur={(event) => {
          if (event.currentTarget.contains(event.relatedTarget as Node)) return;
          if (renderSelected) {
            setFocused(false);
            settings.notify?.("blur");
          }
          onBlur?.(event);
        }}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented || blocked || !isFieldBodyClick(event.target, openTriggerTarget)) return;
          openFromField(active);
        }}
      >
        <FieldDecorator
          decorativeHint
          className={"mp-picker-field " + (range ? "mp-date-range" : "mp-date")}
          id={controlId}
          size={resolvedSize}
          variant={resolvedVariant}
          status={fieldStatus}
          disabled={disabledByFieldset || (range ? locks.every(Boolean) : !!locks[0])}
          readOnly={readonly}
          hint={showHint}
          loading={loading}
          loadingMode={loadingMode}
          filled={texts.some(Boolean)}
          focused={focused}
          composing={false}
          placeholder={placeholders[0]}
          prefix={prefix}
          suffix={
            <>
              {clearable &&
                texts.some(Boolean) &&
                !readonly &&
                !locks.some(Boolean) && (
                  <FieldClearButton
                    label={t("common.clear")}
                    renderIcon={renderClearIcon}
                    onClear={() => {
                      if (!canInteractDirect()) return;
                      const previousValue = cloneEditorValue(value);
                      const next = resolveDateEmptyValue(emptyValue, range);
                      currentInput(previousValue)?.clear(next);
                    }}
                  />
                )}
              <button
                type="button"
                ref={openButton}
                id={renderSelected ? controlId : undefined}
                className="mp-picker-field__open-trigger"
                data-field-open-trigger=""
                disabled={blocked || disabledByFieldset}
                aria-label={renderSelected ? label ?? t("pickerTitle") : t("pickerTitle")}
                aria-labelledby={renderSelected ? labelledBy : undefined}
                aria-describedby={renderSelected ? description : undefined}
                aria-controls={renderSelected && open ? popupId : undefined}
                aria-haspopup="dialog"
                aria-expanded={open}
                onMouseDown={event => event.preventDefault()}
                onClick={() => openFromField(active)}
              >
                {renderSuffixIcon ? renderSuffixIcon({focus: focused, popupOpen: open}) : <IconCalendar aria-hidden="true" />}
              </button>
              {suffix}
              <InputFeedback status={settings.feedbackStatus} />
            </>
          }
        >
          <span
            className="mp-picker-field__controls"
            data-form-composite={range && settings.hasOuterLabel && !renderSelected ? "" : undefined}
            role={groupLabel ? "group" : undefined}
            aria-labelledby={groupLabel}
          >
            {renderSelected ? renderSelected() : display.map((text, i) => {
              const native = attrs as NativeInput;
              const named = native["aria-label"];
              const explicitLabel = native["aria-labelledby"];
              const labelEndpoint =
                groupLabel && settings.labelTarget && named == null && explicitLabel == null;
              const labelledBy =
                explicitLabel ?? (named == null && !range ? settings.labelId : undefined);
              return (
                <Fragment key={i}>
                  {i > 0 && (
                    <span className="mp-picker-field__separator">
                      {renderSeparator ? renderSeparator() : separator ?? " ~ "}
                    </span>
                  )}
                  {labelEndpoint && (
                    <span hidden id={controlId + "-endpoint-" + i}>
                      {t(i ? "fieldPresentation.rangeEnd" : "fieldPresentation.rangeStart")}
                    </span>
                  )}
                  <input
                    {...native}
                    ref={(el) => {
                      inputs.current[i] = el;
                    }}
                    id={i ? controlId + "-" + i : controlId}
                    className="mp-picker-field__input"
                    role="combobox"
                    autoComplete="off"
                    aria-expanded={open}
                    aria-haspopup="dialog"
                    aria-controls={
                      open
                        ? popupId
                        : native["aria-controls"]
                    }
                    aria-label={named}
                    aria-labelledby={
                      labelEndpoint
                        ? groupLabel + " " + controlId + "-endpoint-" + i
                        : labelledBy
                    }
                    aria-describedby={description}
                    aria-invalid={fieldStatus === "danger" ? true : native["aria-invalid"]}
                    placeholder={placeholders[i]}
                    value={text}
                    readOnly={!editable}
                    disabled={locks[i]}
                    onFocus={() => {
                      setActive(i === 1 ? 1 : 0);
                      if (!focused) {
                        setFocused(true);
                        settings.notify?.("focus");
                      }
                    }}
                    onBlur={(e) => {
                      if (
                        inputs.current.includes(
                          e.relatedTarget as HTMLInputElement,
                        )
                      )
                        return;
                      commit(i);
                      composing.current = false;
                      setDraft(null);
                      setFocused(false);
                      settings.notify?.("blur");
                    }}
                    onCompositionStart={(e) => {
                      native.onCompositionStart?.(e);
                      composing.current = true;
                    }}
                    onCompositionEnd={(e) => {
                      native.onCompositionEnd?.(e);
                      composing.current = false;
                      editText(i, e.currentTarget.value);
                    }}
                    onChange={(e) => {
                      editText(i, e.currentTarget.value);
                    }}
                    onKeyDown={(e) => {
                      native.onKeyDown?.(e);
                      if (e.defaultPrevented) return;
                      if (composing.current || e.nativeEvent.isComposing || e.keyCode === 229) {
                        if (e.key === "Escape") e.stopPropagation();
                        return;
                      }
                      if (e.key === "Enter" && draft) {
                        e.preventDefault();
                        commit(i);
                        return;
                      }
                      if (e.altKey || e.ctrlKey || e.metaKey) return;
                      if (e.key === "Escape") {
                        if (!open && draft?.revision !== revision) return;
                        e.preventDefault();
                        e.stopPropagation();
                        setDraft(null);
                        setOpen(false);
                        return;
                      }
                      if (e.key === "Tab") {
                        setOpen(false);
                        return;
                      }
                      if (open || blocked || locks[i] || e.repeat) return;
                      if (e.key === "ArrowDown" || (!editable && e.key === "Enter")) {
                        e.preventDefault();
                        openFromField(i);
                      } else if (!editable && e.key === " ") {
                        e.preventDefault();
                      }
                    }}
                    onKeyUp={(e) => {
                      native.onKeyUp?.(e);
                      if (e.key !== " " || editable || open || blocked || locks[i] ||
                        e.defaultPrevented || composing.current || e.nativeEvent.isComposing || e.keyCode === 229 ||
                        e.altKey || e.ctrlKey || e.metaKey) return;
                      e.preventDefault();
                      openFromField(i);
                    }}
                  />
                </Fragment>
              );
            })}
          </span>
        </FieldDecorator>
      </div>
    </InternalTrigger>
  );
}
const DateInput = forwardRef<DateInstance, DateProps>((props, ref) => (
  <Field props={props} range={false} instanceRef={ref} />
));
const RangeInput = forwardRef<DateInstance, DateRangeProps>((props, ref) => (
  <Field props={props} range instanceRef={ref} />
));
export const DateField = Object.assign(withPropsDefaults<DateProps, DateInstance>(DateInput, dateProps), { Picker: DatePicker });
export const DateRangeField = Object.assign(withPropsDefaults<DateRangeProps, DateRangeInstance>(RangeInput, dateRangeProps), {
  Picker: DateRangePicker,
});
