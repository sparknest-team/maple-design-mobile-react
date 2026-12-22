"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { switchProps } from "./props";
import { Context } from "../context";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { eventOriginatesWithin } from "../_utils/event-origin";
import { forwardRef, useRef, useState, type ButtonHTMLAttributes,
  type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { useFieldEmptyValues, useFormErrorDescription, useFormField, mergeDescription } from "../form/context";
import { FieldEditor, type EditorOptions } from "../_components/FieldEditor";
import { fieldReadClass } from "../_components/field-edit-mode";
import { useChoiceModel } from "../checkbox/ChoicePresentation";
import { InputPendingFeedback } from "../input/InputEditor";
import { invokeBeforeHook, type BeforeHookDone } from "../utils/before-hook";
import type { ControlShape, SemanticStatus } from "../utils/constants";

export type SwitchValue = string | number | boolean;
export type SwitchSize = "sm" | "md" | "lg";
export type SwitchShape = ControlShape;
export type SwitchVariant = "default" | "outline" | "tonal" | "line";
export type SwitchInstance = HTMLButtonElement;
type Activation = MouseEvent<HTMLButtonElement> | KeyboardEvent<HTMLButtonElement>;
export type SwitchBeforeChange = (
  payload: { value: SwitchValue; previousValue: SwitchValue | null }, done: BeforeHookDone,
  context: { signal: AbortSignal; event?: Event }
) => boolean | void | Promise<boolean | void>;

interface ControlProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value" | "defaultValue" | "onChange" | "onClick" | "children"> {
  value: SwitchValue | null;
  readValue?: () => SwitchValue | null;
  checkedValue?: SwitchValue;
  uncheckedValue?: SwitchValue;
  readOnly?: boolean;
  loading?: boolean;
  shape?: SwitchShape;
  variant?: SwitchVariant;
  size?: SwitchSize;
  status?: SemanticStatus;
  checkedColor?: string;
  uncheckedColor?: string;
  loadingColor?: string;
  beforeChange?: SwitchBeforeChange;
  checkedText?: ReactNode;
  uncheckedText?: ReactNode;
  checkedIcon?: ReactNode;
  uncheckedIcon?: ReactNode;
  ripple?: boolean;
  handleElevation?: boolean | number;
  controlled?: boolean;
  onPendingChange?: (pending: boolean) => void;
  onClick?: (event: Activation) => void;
  onChange?: (value: SwitchValue, event: Event) => void;
  canInteract?: () => boolean;
}

const SwitchControl = forwardRef<SwitchInstance, ControlProps>(function SwitchControl({
  value, readValue, checkedValue = true, uncheckedValue = false, readOnly, loading, disabled,
  shape = "default", variant = "default", size, status, checkedColor, uncheckedColor, loadingColor, beforeChange, checkedText,
  uncheckedText, checkedIcon, uncheckedIcon, ripple = true, handleElevation = true, onClick,
  onChange, canInteract, controlled, onPendingChange, onKeyDown, onFocus, onBlur, style, className, ...attrs
}, ref) {
  const { describe } = useFormErrorDescription();
  const resolvedSize = size ?? "md";
  const [pending, setPending] = useState(false);
  useLayoutEffect(() => {
    onPendingChange?.(pending);
    return () => onPendingChange?.(false);
  }, [pending, onPendingChange]);
  const [wave, setWave] = useState(0);
  const active = useRef<AbortController | null>(null);
  const activationScope = useRef<symbol | null>(null);
  const change = useRef(onChange);
  useLayoutEffect(() => { change.current = onChange; }, [onChange]);
  useLayoutEffect(() => {
    const scope = Symbol();
    activationScope.current = scope;
    setPending(false);
    return () => {
      activationScope.current = null;
      active.current?.abort();
      active.current = null;
    };
  }, [controlled, value, checkedValue, uncheckedValue, loading, disabled, readOnly]);
  const checked = value === checkedValue;
  const busy = Boolean(loading || pending);
  async function activate(event: Activation) {
    if (event.defaultPrevented || !eventOriginatesWithin(event)) return;
    const scope = activationScope.current;
    if (!scope || disabled || busy || active.current || canInteract?.() === false) return;
    onClick?.(event);
    if (event.defaultPrevented || readOnly || scope !== activationScope.current || canInteract?.() === false) return;
    if (ripple && Context.enableRipple) setWave(previous => previous + 1);
    const current = readValue ? readValue() : value;
    const next = current === checkedValue ? uncheckedValue : checkedValue;
    if (beforeChange) {
      const controller = new AbortController();
      active.current = controller;
      setPending(true);
      const context = { signal: controller.signal, event: event.nativeEvent };
      try {
        const allowed = await invokeBeforeHook(done => beforeChange({value: next, previousValue: current}, done, context), context);
        if (!allowed || controller.signal.aborted) return;
      } catch {
        return;
      } finally {
        if (active.current === controller) { active.current = null; setPending(false); }
      }
    }
    change.current?.(next, event.nativeEvent);
  }
  const elevation = handleElevation === true ? 2 : typeof handleElevation === "number" && Number.isFinite(handleElevation)
    ? Math.max(0, Math.min(24, Math.trunc(handleElevation))) : 0;
  const colors = { "--mp-switch-current-track": checked ? checkedColor : uncheckedColor,
    "--mp-switch-loading-color": loadingColor, ...style } as CSSProperties;
  const classes = ["mp-switch", shape !== "default" && "mp-switch--shape-" + shape, "mp-switch--variant-" + variant, "mp-switch--size-" + resolvedSize,
    status && "mp-switch--status-" + status,
    checked && "mp-switch--checked", busy && "mp-switch--loading", disabled && "mp-switch--disabled", className].filter(Boolean).join(" ");
  return <button {...attrs} ref={ref} type="button" role="switch" aria-checked={checked} aria-busy={busy || attrs["aria-busy"]}
    aria-describedby={describe(attrs["aria-describedby"])}
    aria-readonly={readOnly || attrs["aria-readonly"]} aria-disabled={disabled || attrs["aria-disabled"]}
    disabled={disabled || busy} className={classes} style={colors} onClick={activate}
    onFocus={event => { if (eventOriginatesWithin(event)) onFocus?.(event); }}
    onBlur={event => { if (eventOriginatesWithin(event)) onBlur?.(event); }}
    onKeyDown={event => {
      if (!eventOriginatesWithin(event)) return;
      onKeyDown?.(event);
      if (
        event.defaultPrevented ||
        event.nativeEvent.isComposing ||
        event.keyCode === 229 ||
        (event.key !== "Enter" && event.key !== " ")
      ) return;
      if (!event.repeat) void activate(event);
      event.preventDefault();
    }}>
    <span className="mp-switch__track" aria-hidden="true"/>
    {variant !== "line" && resolvedSize !== "sm" && <span className="mp-switch__text">{checked ? checkedText : uncheckedText}</span>}
    <span className="mp-switch__handle" style={{boxShadow: elevation ? `0 ${elevation / 2}px ${elevation + 1}px var(--mp-switch-shadow-color)` : "none"}}>
      {ripple && wave > 0 && <span key={wave} className="mp-switch__ripple" aria-hidden="true"/>}
      {busy ? <svg className="mp-switch__loading" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="42 15"/>
      </svg> : checked ? checkedIcon : uncheckedIcon}
    </span>
  </button>;
});

type PresentedValue = SwitchValue | null;
export interface SwitchProps extends Omit<ControlProps, "value" | "readValue" | "controlled" | "onPendingChange" | "onChange" | "canInteract">, EditorOptions<PresentedValue> {
  value?: PresentedValue;
  defaultValue?: SwitchValue;
  readPretty?: boolean;
  renderRead?: (value: PresentedValue) => ReactNode;
  clearable?: boolean;
  emptyValues?: readonly unknown[];
  emptyValue?: PresentedValue | (() => PresentedValue);
  emptyText?: string;
  onValueChange?: (value: PresentedValue) => void;
  onChange?: (value: PresentedValue, event: Event) => void;
}

const PresentedSwitch = forwardRef<SwitchInstance, SwitchProps>(function Switch(props, ref) {
  const { settings, controlId: id } = useFormField(props.id);
  useFieldEmptyValues(settings, props.emptyValues);
  const {
    editMode = settings.editMode ?? "direct", readPretty = settings.readPretty, renderRead, clearable,
    emptyValues = settings.emptyValues ?? [null, undefined, ""], emptyValue, emptyText = settings.emptyText ?? "-",
    open, defaultOpen, onOpenChange, beforeCommit, popupContainer, placeholder,
    value, defaultValue, uncheckedValue = false, onValueChange, onChange, ...localControl
  } = props;
  const resolvedStatus = localControl.status ?? settings.status;
  const control = { ...localControl, disabled: localControl.disabled ?? settings.disabled,
    readOnly: localControl.readOnly ?? settings.readOnly,
    status: editMode === "direct" ? resolvedStatus : localControl.status,
    "aria-invalid": (editMode === "direct" ? resolvedStatus : localControl.status) === "danger" ? true : localControl["aria-invalid"],
    "aria-describedby": mergeDescription(localControl["aria-describedby"], settings.descriptionId),
  };
  const { current, readCurrent, publish: publishValue } = useChoiceModel(
    value, defaultValue === undefined ? uncheckedValue : defaultValue, undefined, onValueChange,
  );
  const [locked, setLocked] = useState(false);
  function publish(next: PresentedValue, event: Event) {
    publishValue(next, event);
    onChange?.(next, event);
    settings.notify?.("change");
  }
  const text = emptyValues.includes(current) || current == null ? emptyText :
    typeof current === "boolean" ? current ? "✓" : "—" : String(current);
  if (readPretty) {
    return <div id={id} className={fieldReadClass(localControl.size, settings.size, control.className)}
      style={control.style} aria-label={control["aria-label"]} aria-labelledby={control["aria-labelledby"] ?? (control["aria-label"] ? undefined : settings.labelId)}
      aria-describedby={control["aria-describedby"]} aria-busy={control.loading || control["aria-busy"]}>
      {renderRead ? renderRead(current) : text}
      {control.loading && <InputPendingFeedback/>}
    </div>;
  }
  if (editMode === "direct") return <SwitchControl {...control} id={id} ref={ref} value={current} readValue={readCurrent} controlled={value !== undefined} uncheckedValue={uncheckedValue} onChange={publish}
    onFocus={event => { control.onFocus?.(event); settings.notify?.("focus"); }}
    onBlur={event => { control.onBlur?.(event); settings.notify?.("blur"); }} />;
  const clear = () => typeof emptyValue === "function" ? emptyValue() : emptyValue === undefined ? uncheckedValue : emptyValue;
  return <div className={["mp-switch", `mp-switch--${editMode}`, "mp-field-presentation-host", control.className].filter(Boolean).join(" ")} style={control.style}>
    <FieldEditor<PresentedValue> key={editMode} value={current} text={text} id={id}
      blocked={Boolean(control.disabled || control.readOnly)} locked={locked}
      referenceLoading={control.loading} referenceFeedback={<InputPendingFeedback/>}
      options={{ ...control, "aria-labelledby": control["aria-labelledby"] ?? (control["aria-label"] ? undefined : settings.labelId), editMode, open, defaultOpen, onOpenChange, beforeCommit, popupContainer, placeholder }}
      clear={clearable ? clear : undefined} publishShortcut={publish} publish={(next, event) => publish(next, event.nativeEvent)}
      resetControlOnClose guardControlEvents
      renderField={(draft, update, pending, _confirm, _error, _select, _actions, readDraft, canInteract) => <SwitchControl {...control} className={undefined} style={undefined}
        ref={ref} id={id} value={draft} readValue={readDraft} uncheckedValue={uncheckedValue} disabled={pending || control.disabled}
        canInteract={canInteract} onPendingChange={setLocked} onChange={update}/>} />
  </div>;
});

export const Switch = withPropsDefaults<SwitchProps, SwitchInstance>(PresentedSwitch, switchProps);
