"use client";
import { FormFieldContext, mergeDescription } from "../form/context";
import { InputFeedback } from "../input/InputFeedback";
import { forwardRef, useContext, useId, useImperativeHandle, useRef, useState, type ReactNode } from "react";
import { commonDefaults } from "../locale/defaults/common";
import { useI18n } from "../locale/runtime";
import { FieldClearButton } from "../_components/FieldClearButton";
import { FieldDecorator } from "../_components/FieldDecorator";
import { useDecoratedInputGroup } from "../input/context";
import type { InputProps } from "../input/props";
import { useNumberEditor, type NumberEditorProps } from "./NumberEditor";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { StepButton, type StepRepeat } from "./StepButton";

export interface NumberFieldProps extends Omit<NumberEditorProps, "prefix">,
  Pick<InputProps, "variant" | "status" | "hint" | "size" | "loading" | "loadingMode" | "renderClearIcon"> {
  mode?: "button" | "embed" | "input";
  descriptionOrigin?: HTMLDivElement | null;
  press?: boolean;
  plus?: ReactNode;
  minus?: ReactNode;
  prefix?: ReactNode;
  suffix?: ReactNode;
  prepend?: ReactNode;
  append?: ReactNode;
}
export const NumberField = forwardRef<HTMLInputElement, NumberFieldProps>(function NumberField({ descriptionOrigin, mode = "embed", press = true, renderClearIcon, plus, minus, prefix, suffix, prepend, append,
  variant, status, hint, size, loading, loadingMode, className, style, id, placeholder, onFocus, onBlur, ...props }, ref) {
  const { t } = useI18n(commonDefaults);
  const merged = useDecoratedInputGroup({ variant, status, hint, size, disabled:props.disabled, readOnly:props.readOnly });
  const fallbackId = useId(), inputId = id ?? fallbackId;
  const [focused, setFocused] = useState(false);
  const repeatRef = useRef<StepRepeat | null>(null);
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => input.current!, []);
  const { descriptionId, feedbackStatus } = useContext(FormFieldContext);
  const [localHelp, setLocalHelp] = useState("");
  const localId = fallbackId + "-help";
  useLayoutEffect(() => {
    const root = descriptionOrigin?.getRootNode();
    if (!descriptionId || !root || root === input.current?.getRootNode() || !("getElementById" in root)) {
      setLocalHelp("");
      return;
    }
    const sourceRoot = root as Document | ShadowRoot;
    const source = sourceRoot.getElementById(descriptionId);
    const read = () => setLocalHelp(sourceRoot.getElementById(descriptionId)?.textContent ?? "");
    read();
    if (!source?.parentNode) return;
    const observer = new MutationObserver(read);
    observer.observe(source.parentNode, {childList: true, characterData: true, subtree: true});
    return () => observer.disconnect();
  }, [descriptionOrigin, descriptionId]);
  const field = useNumberEditor({...props, id:inputId, ref:input, disabled:merged.disabled, readOnly:merged.readOnly,
    className:"mp-input-number__input", placeholder:merged.hint ? undefined : placeholder,
    "aria-describedby": descriptionOrigin === undefined ? props["aria-describedby"]
      : mergeDescription(props["aria-describedby"], localHelp ? localId : descriptionId),
    "aria-invalid":merged.status === "danger" ? true : props["aria-invalid"], "aria-busy":loading || props["aria-busy"],
    onFocus:event => { setFocused(true); onFocus?.(event); }, onBlur:event => { setFocused(false); onBlur?.(event); }}, () => repeatRef.current?.stop(), ref);
  const stepAction = useRef({ mode, advance: field.advance });
  useLayoutEffect(() => { stepAction.current = { mode, advance: field.advance }; });
  useLayoutEffect(() => () => repeatRef.current?.stop(), [
    mode, press, merged.disabled, merged.readOnly, props.disableInput, props.disableIncrement,
    props.disableDecrement, props.incrementButton, props.decrementButton, field.pending,
  ]);
  const stepButton = (method: "plus" | "minus") => {
    const increment = method === "plus";
    if (merged.readOnly || mode === "input" || (increment ? props.incrementButton : props.decrementButton) === false) return null;
    return <StepButton repeatRef={repeatRef} method={method} label={t(increment ? "common.increase" : "common.decrease")}
      disabled={merged.disabled || field.pending || (increment ? field.atMax || !!props.disableIncrement : field.atMin || !!props.disableDecrement)}
      compact={mode === "embed"} press={press} advance={(direction,event) => {
        const control = input.current;
        if (!control || field.canEdit?.() === false) return false;
        control.focus();
        // Focusing can synchronously change the field, its value or its constraints.
        const current = stepAction.current;
        return input.current === control && !control.matches(":disabled") &&
          current.mode !== "input" && current.advance(direction,event);
      }}>{increment ? plus : minus}</StepButton>;
  };
  const minusButton = stepButton("minus"), plusButton = stepButton("plus");
  const hasPrefix = prefix != null || (mode === "button" && minusButton);
  const clearButton = field.canClear && <FieldClearButton label={t("common.clear")} renderIcon={renderClearIcon} onClear={event => {
    if (field.canEdit?.() === false) return;
    field.clear(event.nativeEvent);
    if (field.canEdit?.() !== false) input.current?.focus();
  }}/>;
  const hasSuffix = feedbackStatus || clearButton || suffix != null || plusButton || (mode === "embed" && minusButton);
  return <div data-form-editor-id={inputId} className={["mp-input-number", "mp-input-number--mode-"+mode, "mp-input-number--size-"+merged.size,
    merged.disabled && "mp-input-number--disabled", merged.readOnly && "mp-input-number--readonly",className].filter(Boolean).join(" ")}
    style={style} aria-busy={loading || field.pending || undefined}>
    {prepend != null && <div className="mp-input-number__addon mp-input-number__prepend">{prepend}</div>}
    <FieldDecorator className="mp-input-number__field" {...merged} id={inputId} filled={!!field.display} focused={focused} composing={field.composing} placeholder={placeholder}
      rootAttrs={{onMouseDown: event => {
        const target = event.target as Element;
        if (merged.disabled || event.defaultPrevented || target.closest('button, a, input, textarea, select, [role="button"]')) return;
        event.preventDefault();
        input.current?.focus();
      }}}
      loading={loading || field.pending} loadingMode={loadingMode}
      readOnly={merged.readOnly || !!props.disableInput || field.pending}
      prefix={hasPrefix ? <>{mode === "button" && minusButton}{prefix != null && <span className="mp-input-number__prefix">{prefix}</span>}</> : undefined}
      suffix={hasSuffix ? <>{clearButton}{suffix != null && <span className="mp-input-number__suffix">{suffix}</span>}<InputFeedback status={feedbackStatus} />
        {mode === "embed" ? <div className="mp-input-number__step">{plusButton}{minusButton}</div> : plusButton}</> : undefined}>
      {field.input}
    </FieldDecorator>
    {localHelp && <span hidden id={localId}>{localHelp}</span>}
    {append != null && <div className="mp-input-number__addon mp-input-number__append">{append}</div>}
  </div>;
});
