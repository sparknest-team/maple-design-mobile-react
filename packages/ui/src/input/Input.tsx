"use client";
import { useTextWordCount } from "../_utils/use-text-word-count";
import { Loading } from "../loading/Loading";
import { InputFeedback } from "../input/InputFeedback";
import { listenForNativeFieldReset } from "../_utils/native-field-reset";
import { commonDefaults } from "../locale/defaults/common";
import { useI18n } from "../locale/runtime";
import { useControlledWarning } from "../_utils/use-controlled-warning";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useContext,
  useEffect,
  useRef,
  useState,
  type SyntheticEvent,
  type ChangeEvent,
  type KeyboardEvent,
} from "react";
import { FieldClearButton } from "../_components/FieldClearButton";
import { FieldDecorator } from "../_components/FieldDecorator";
import { fieldReadClass } from "../_components/field-edit-mode";
import { captureTextSelection, displayText, normalizeTextInputValue, resolveTextLimit } from "../utils/text-input-value";
import { FormFieldContext, mergeDescription, useFieldEmptyValues, useFormErrorDescription, useFormField } from "../form/context";
import { TextEditorContext, useTextEditorEvents } from "../_components/text-editor-events";
import { InputEditor, type EditorFieldProps } from "./InputEditor";
import { InputInteractionContext, useDecoratedInputGroup } from "./context";
import { useInputHandle } from "./use-input-handle";
import type { InputProps, InputInstance } from "./props";
type EditEvent =
  SyntheticEvent<HTMLInputElement> | SyntheticEvent<HTMLButtonElement>;
export const Input = forwardRef<InputInstance, InputProps>(
  function Input(original, forwardedRef) {
    const interaction = useContext(InputInteractionContext);
    const resetValueFromOwner = useRef(interaction.resolveNativeResetValue);
    useLayoutEffect(() => { resetValueFromOwner.current = interaction.resolveNativeResetValue; }, [interaction.resolveNativeResetValue]);
    const { compositionScope } = interaction;
    const managesComposition = compositionScope !== undefined && compositionScope.input === forwardedRef;
    const { settings, controlId: id } = useFormField(original.id);
    const { describe } = useFormErrorDescription();
    useFieldEmptyValues(settings, original.emptyValues);
    const props = { ...original, editMode: original.editMode ?? settings.editMode,
      readPretty: original.readPretty ?? settings.readPretty, emptyText: original.emptyText ?? settings.emptyText,
      emptyValues: original.emptyValues ?? settings.emptyValues,
      "aria-describedby": describe(mergeDescription(original["aria-describedby"])),
    };
    const {
      instanceRef, value,
      defaultValue = "",
      type = "text",
      size: _size,
      variant: _variant,
      status: _status,
      disabled: _disabled,
      readOnly: _readOnly,
      hint: _hint,
      clearable = false,
      renderClearIcon,
      prefix,
      suffix,
      ariaLabel,
      loading = false,
      loadingMode = "default",
      loadingIcon,
      maxLength = 0,
      showWordLimit = false,
      wordLength,
      wordSlice,
      modelModifiers,
      editMode = "direct",
      open, defaultOpen, beforeCommit, onOpenChange, popupContainer,
      readPretty = false,
      emptyText = "-",
      renderRead,
      emptyValue = "",
      emptyValues = [null, undefined, ""],
      inputAttrs: _removedInputAttrs,
      onChange,
      onCommit,
      onClear,
      onClick,
      onPressEnter,
      onFocus,
      onBlur,
      onKeyDown,
      onCompositionStart,
      onCompositionEnd,
      className,
      style,
      placeholder,
      id: _providedId,
      ...native
    } = props as typeof props & { inputAttrs?: unknown };
    const { t } = useI18n(commonDefaults);
    const merged = useDecoratedInputGroup(props);
    const blocked = merged.disabled || merged.readOnly;
    useControlledWarning({
      component: "Input",
      controlled: value !== undefined,
      hasOnChange: Boolean(onChange),
      interactive: !merged.disabled && !merged.readOnly && !readPretty,
    });
    const initial = useRef(defaultValue);
    const [local, setLocal] = useState<string | null>(value === undefined ? defaultValue : "");
    // Taking control discards the old draft so releasing control starts empty.
    if (value !== undefined && local !== "") setLocal("");
    const raw = value !== undefined ? value : local;
    const display = displayText(raw, emptyValues);
    const { length: limit, errorOnly } = resolveTextLimit(maxLength);
    const needsCount = !readPretty && editMode === "direct" && limit > 0 && (showWordLimit || errorOnly);
    const count = useTextWordCount(needsCount, display, wordLength);
    const [draft, setDraft] = useState(display);
    const [composing, setComposing] = useState(false);
    const composingRef = useRef(false),
      duplicate = useRef<string | undefined>(undefined);
    const interruptedComposition = useRef(false);
    const [focused, setFocused] = useState(false);
    const editRevision = useRef(0);
    const valueRevision = useRef(0);
    const enter = useRef<typeof handleEnter | null>(null);
    useLayoutEffect(() => {
      enter.current = handleEnter;
      return () => { enter.current = null; };
    });
    const {input: node, attach: attachInput, editor} = useInputHandle(forwardedRef, instanceRef, editMode,
      !readPretty && !merged.disabled && (editMode === "direct" || !merged.readOnly));
    useLayoutEffect(() => {
      // Native dialogs use the attribute each time they open.
      node.current?.toggleAttribute("autofocus", Boolean(native.autoFocus));
    }, [editMode, native.autoFocus, node, readPretty]);
    const baseline = useRef<string | null>(display);
    const pendingCommit = useRef<string | null | undefined>(undefined);
    const previousExternal = useRef(value),
      requested = useRef<string | null | undefined>(undefined);
    const current = useRef({
      display,
      emptyValues,
      value,
      disabled: merged.disabled,
      readOnly: merged.readOnly,
      clearable,
    });
    useLayoutEffect(() => {
      current.current = { display, emptyValues, value, disabled: merged.disabled, readOnly: merged.readOnly, clearable };
    }, [display, emptyValues, value, merged.disabled, merged.readOnly, clearable]);
    useEffect(() => {
      if (value !== previousExternal.current) {
        if (value === pendingCommit.current || value !== requested.current) {
          baseline.current = display;
          pendingCommit.current = undefined;
        }
        previousExternal.current = value;
        requested.current = undefined;
      }
    }, [value, display]);
    useEffect(() => {
      const control = node.current;
      if (!control || editMode !== "direct") return;
      return listenForNativeFieldReset(control, () => {
        if (node.current !== control) return;
        editRevision.current++;
        const state = current.current;
        const ownerValue = resetValueFromOwner.current?.(control);
        const resetValue = ownerValue === undefined ? initial.current : ownerValue;
        const next = ownerValue !== undefined || state.value === undefined
          ? displayText(resetValue, state.emptyValues)
          : state.display;
        current.current = { ...state, display: next };
        if (state.value === undefined) setLocal(resetValue);
        setDraft(next);
        setComposing(false);
        // Native composition events can arrive after a form reset.
        interruptedComposition.current ||= composingRef.current;
        composingRef.current = false;
        duplicate.current = undefined;
        pendingCommit.current = undefined;
        requested.current = undefined;
        baseline.current = next;
        control.value = next;
      }, () => valueRevision.current);
    }, [native.form, readPretty, editMode, node]);
    const [presentation, setPresentation] = useState({ readPretty, editMode });
    if (presentation.readPretty !== readPretty || presentation.editMode !== editMode) {
      setPresentation({ readPretty, editMode });
      setComposing(false);
      setFocused(false);
    }
    useLayoutEffect(() => {
      composingRef.current = false;
      duplicate.current = undefined;
    }, [readPretty, editMode]);
    useLayoutEffect(() => {
      if ((!blocked && !managesComposition) || !composingRef.current) return;
      interruptedComposition.current = true;
      composingRef.current = false;
      setComposing(false);
    }, [blocked, managesComposition, compositionScope?.open, display]);
    const busy = loading || native["aria-busy"];
    const handleClick: InputProps["onClick"] = event => {
      if (!merged.disabled && event.currentTarget.contains(event.target as Node)) onClick?.(event);
    };
    const { canEdit, acceptEditorEvent, editorEvents } = useTextEditorEvents(
      forwardedRef, () => composingRef.current ? draft : current.current.display, native,
    );
    if (readPretty) {
      const text = display ? (type === "password" ? "••••••" : display) : emptyText;
      return (
        <div className={["mp-input", "mp-input--read-pretty", "mp-field-presentation-host", className].filter(Boolean).join(" ")} style={style} onClick={handleClick}>
          <div id={id} className={fieldReadClass(merged.size, settings.size)}
            aria-label={ariaLabel ?? native["aria-label"]}
            aria-labelledby={native["aria-labelledby"]}
            aria-describedby={native["aria-describedby"]}
            aria-busy={busy}>
            {renderRead ? renderRead(raw) : text}
            {loading && <Loading size="sm" className="mp-pending-feedback" aria-busy="true"/>}
          </div>
        </div>
      );
    }
    const overLimit = errorOnly && limit > 0 && count > limit;
    const normalize = (text: string) =>
      normalizeTextInputValue(text, {
        numeric: type === "number",
        maxLength: limit,
        errorOnly,
        wordLength,
        wordSlice,
      });
    function modelValue(text: string | null) {
      return modelModifiers?.trim && typeof text === "string" ? text.trim() : text;
    }
    function publish(text: string | null, event: EditEvent) {
      valueRevision.current++;
      const next = modelValue(text);
      requested.current = next;
      if (value === undefined) setLocal(text);
      onChange?.(next, event);
    }
    function discardDisabledInput(input: HTMLInputElement) {
      if (!input.matches(":disabled")) return false;
      editRevision.current++;
      if (composingRef.current) {
        interruptedComposition.current = true;
        composingRef.current = false;
        setComposing(false);
      }
      input.value = current.current.display;
      return true;
    }
    function process(event: SyntheticEvent<HTMLInputElement>) {
      if (blocked || !acceptEditorEvent(event) || discardDisabledInput(event.currentTarget)) return;
      const input = event.currentTarget;
      const revision = ++editRevision.current;
      const { value: previousValue, display: previousDisplay } = current.current;
      const text = input.value;
      const restoreSelection = captureTextSelection(input);
      const next = normalize(text);
      if (node.current !== input || revision !== editRevision.current ||
        !acceptEditorEvent(event) || discardDisabledInput(input)) return;
      const latest = current.current;
      if (latest.disabled || latest.readOnly ||
        !Object.is(latest.value, previousValue) || latest.display !== previousDisplay) {
        input.value = latest.display;
        return;
      }
      if (next !== text) {
        input.value = next;
        restoreSelection?.(next);
      }
      interaction.onProcessedInput?.(input,next,event.nativeEvent);
      settings.notify?.("input");
      if (current.current.value === undefined) {
        current.current.display = displayText(next, current.current.emptyValues);
      }
      publish(next, event);
      if (value !== undefined && restoreSelection) {
        // React restores the owner's accepted text after the native change handler returns.
        queueMicrotask(() => {
          if (revision === editRevision.current && node.current === input && input.value !== next) {
            restoreSelection(input.value);
          }
        });
      }
    }
    function change(event: ChangeEvent<HTMLInputElement>) {
      if (blocked || discardDisabledInput(event.currentTarget)) return;
      const nativeInput = event.nativeEvent as InputEvent;
      const composingInput = nativeInput.isComposing || nativeInput.inputType === "insertCompositionText" || nativeInput.inputType === "insertFromComposition";
      if (interruptedComposition.current && composingInput) {
        event.currentTarget.value = current.current.display;
        return;
      }
      if (composingRef.current || nativeInput.isComposing) {
        valueRevision.current++;
        setDraft(event.currentTarget.value);
        return;
      }
      if (duplicate.current !== undefined) {
        const duplicateValue = duplicate.current;
        if (event.currentTarget.value === duplicateValue && (composingInput || !nativeInput.inputType)) return;
        duplicate.current = undefined;
      }
      process(event);
    }
    function commit(event: EditEvent) {
      if (blocked || composingRef.current || node.current?.matches(":disabled") || canEdit?.() === false) return;
      const state = current.current;
      const next = modelModifiers?.trim ? state.display.trim() : state.display;
      if (next !== state.display) {
        if (state.value === undefined) state.display = next;
        if (requested.current !== next) publish(next, event);
        else if (state.value === undefined) setLocal(next);
      }
      if (next !== baseline.current) {
        baseline.current = next;
        onCommit?.(next, event);
        settings.notify?.("change");
      }
    }
    function handleEnter(event: KeyboardEvent<HTMLInputElement>) {
      if (!acceptEditorEvent(event) || event.currentTarget !== node.current || blocked || composingRef.current ||
        discardDisabledInput(event.currentTarget) || event.nativeEvent.isComposing || event.keyCode === 229) return;
      if (interaction.shouldCommitOnEnter?.(event.currentTarget) !== false) commit(event);
      onPressEnter?.(event);
    }
    if (editMode !== "direct") {
      const name = ariaLabel || native["aria-label"] || undefined;
      const labelledBy = native["aria-labelledby"] ??
        (name ? undefined : settings.labelId);
      return <div className={["mp-input", `mp-input--${editMode}`, "mp-field-presentation-host", className].filter(Boolean).join(" ")} style={style} onClick={handleClick}>
        <InputEditor key={editMode} editorRef={editor}
          options={{ ...props, onClick: undefined, ariaLabel: name, "aria-label": name, "aria-labelledby": labelledBy,
            editMode, open, defaultOpen, beforeCommit, onOpenChange, popupContainer }}
          value={raw} text={type === "password" && display ? "••••••" : display}
          blocked={blocked} id={id}
          publish={(next, event) => { publish(next, event); onCommit?.(next, event); settings.notify?.("change"); }}
          field={EditorField} inputRef={attachInput} />
      </div>;
    }
    const clear =
      !blocked && clearable && !!(composing ? draft : display) ? (
        <FieldClearButton label={t("common.clear")} renderIcon={renderClearIcon} onClear={event => {
            const input = node.current;
            const { value: previousValue, display: previousDisplay } = current.current;
            const previousEdit = editRevision.current, previousInput = valueRevision.current;
            const canClear = () => {
              const latest = current.current;
              return input && node.current === input && latest.clearable && !composingRef.current &&
                !latest.disabled && !latest.readOnly && !input.matches(":disabled") && canEdit?.() !== false &&
                Object.is(latest.value, previousValue) && latest.display === previousDisplay &&
                editRevision.current === previousEdit && valueRevision.current === previousInput;
            };
            if (!display || !canClear()) return;
            onClear?.(event);
            if (!canClear()) return;
            settings.notify?.("clear");
            if (!canClear()) return;
            const next =
              typeof emptyValue === "function" ? emptyValue() : emptyValue;
            if (!canClear()) return;
            pendingCommit.current = modelValue(next);
            if (node.current) interaction.onProcessedInput?.(node.current,next ?? "",event.nativeEvent);
            settings.notify?.("input");
            const beforePublish = current.current;
            const refreshBaseline = () => {
              const state = current.current;
              baseline.current = state === beforePublish && value === undefined
                ? displayText(next, state.emptyValues)
                : state.display;
            };
            publish(next, event);
            if (next !== raw) {
              refreshBaseline();
              onCommit?.(next, event);
              settings.notify?.("change");
            }
            node.current?.focus();
            refreshBaseline();
          }} />
      ) : null;
    const tail = (
      <>
        {clear}
        {showWordLimit && limit > 0 && (
          <span className="mp-input__word-limit" aria-live="polite">
            {count}/{limit}
          </span>
        )}
        {suffix}
        <InputFeedback status={settings.feedbackStatus} />
      </>
    );
    return (
      <div
        className={[
          "mp-input",
          merged.disabled && "mp-input--disabled",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        style={style}
        onClick={handleClick}
        onMouseDown={(event) => {
          if (
            merged.disabled ||
            !event.currentTarget.contains(event.target as Node) ||
            (event.target as HTMLElement).closest(
              'button,a,input,textarea,select,[role="button"]',
            )
          )
            return;
          event.preventDefault();
          node.current?.focus();
        }}
      >
        <FieldDecorator
          {...merged}
          status={overLimit ? "danger" : merged.status}
          id={id}
          prefix={prefix}
          suffix={
            clear || (showWordLimit && limit > 0) || suffix != null || settings.feedbackStatus
              ? tail
              : undefined
          }
          placeholder={placeholder}
          filled={!!(composing ? draft : display)}
          focused={focused}
          composing={composing}
          loading={loading}
          loadingMode={loadingMode}
          loadingIcon={loadingIcon}
        >
          <input
            {...native}
            id={id}
            autoComplete="off"
            maxLength={undefined}
            ref={attachInput}
            className="mp-input__inner"
            value={composing ? draft : display}
            type={type === "number" ? "text" : type}
            inputMode={
              type === "number"
                ? "decimal"
                : native.inputMode
            }
            disabled={merged.disabled}
            readOnly={merged.readOnly}
            aria-label={
              ariaLabel ?? native["aria-label"]
            }
            aria-invalid={(overLimit ? "danger" : merged.status) === "danger" ? true : native["aria-invalid"]}
            aria-busy={busy}
            placeholder={merged.hint ? undefined : placeholder}
            onChange={change}
            {...editorEvents}
            onFocus={(event) => {
              baseline.current = display;
              setFocused(true);
              onFocus?.(event);
              settings.notify?.("focus");
            }}
            onBlur={(event) => {
              editRevision.current++;
              setFocused(false);
              if (interaction.shouldCommitOnBlur?.(event.currentTarget) !== false) commit(event);
              onBlur?.(event);
              settings.notify?.("blur");
            }}
            onKeyDown={(event) => {
              if (!acceptEditorEvent(event)) return;
              if (managesComposition && (composingRef.current || event.nativeEvent.isComposing || event.keyCode === 229)) {
                if (event.key === "Escape") event.stopPropagation();
                return;
              }
              onKeyDown?.(event);
              // The keydown callback may synchronously replace or disable the field.
              if (!event.defaultPrevented && event.key === "Enter") enter.current?.(event);
            }}
            onCompositionStart={(event) => {
              if (!acceptEditorEvent(event)) return;
              editRevision.current++;
              if (!blocked && !discardDisabledInput(event.currentTarget)) {
                duplicate.current = undefined;
                interruptedComposition.current = false;
                composingRef.current = true;
                setDraft(event.currentTarget.value);
                setComposing(true);
              }
              onCompositionStart?.(event);
            }}
            onCompositionEnd={(event) => {
              if (!acceptEditorEvent(event)) return;
              const composed = event.currentTarget.value;
              if (discardDisabledInput(event.currentTarget)) {
                interruptedComposition.current = false;
                duplicate.current = composed;
              } else if (interruptedComposition.current) {
                interruptedComposition.current = false;
                duplicate.current = event.currentTarget.value;
                event.currentTarget.value = current.current.display;
              } else if (composingRef.current) {
                composingRef.current = false;
                setComposing(false);
                if (!blocked) {
                  duplicate.current = event.currentTarget.value;
                  process(event);
                }
              }
              onCompositionEnd?.(event);
            }}
          />
        </FieldDecorator>
      </div>
    );
  },
);
function EditorField({ options, id, inputRef, draft, update, pending, confirm, canEdit }: EditorFieldProps) {
  const parent = useContext(FormFieldContext);
  return <FormFieldContext.Provider value={{...parent, notify: undefined, registerEmptyValues: undefined, status: undefined, feedbackStatus: undefined}}>
    <TextEditorContext.Provider value={{ input: inputRef, canEdit }}>
      <Input {...options} instanceRef={undefined} editMode="direct" className={undefined} style={undefined}
        id={id} ref={inputRef} value={draft} loading={pending || options.loading} disabled={pending || options.disabled}
        onChange={update} onCommit={undefined}
        onPressEnter={event => {
          options.onPressEnter?.(event);
          if (!event.defaultPrevented) { event.preventDefault(); confirm(event); }
        }} />
    </TextEditorContext.Provider>
  </FormFieldContext.Provider>;
}
export default Input;
