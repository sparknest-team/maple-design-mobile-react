"use client";
import { useTextWordCount } from "../_utils/use-text-word-count";
import { Loading } from "../loading/Loading";
import { InputPendingFeedback } from "../input/InputEditor";
import { InputFeedback } from "../input/InputFeedback";
import { listenForNativeFieldReset } from "../_utils/native-field-reset";
import { useI18n } from "../locale-provider/LocaleProvider";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type SyntheticEvent,
  type ChangeEvent,
} from "react";
import { FieldClearButton } from "../_components/FieldClearButton";
import { FieldDecorator } from "../_components/FieldDecorator";
import { captureTextSelection, displayText, normalizeTextInputValue, resolveTextLimit } from "../utils/text-input-value";
import { FormFieldContext, mergeDescription, useFieldEmptyValues, useFormErrorDescription, useFormField } from "../form/context";
import { FieldEditor } from "../_components/FieldEditor";
import { fieldReadClass } from "../_components/field-edit-mode";
import { TextEditorContext, useTextEditorEvents } from "../_components/text-editor-events";
import { NativeTextarea } from "./NativeTextarea";
import { resolveTextareaAutoSize } from "./sizing";
import { useDecoratedInputGroup } from "../input/context";
import { useTextareaHandle } from "../input/use-input-handle";
import type { TextareaProps, TextareaInstance } from "./props";
function domClickHandler(handler: TextareaProps["onClick"]): TextareaProps["onClick"] {
  return handler && (event => {
    if (event.currentTarget.contains(event.target as Node)) handler(event);
  });
}

type EditEvent =
  SyntheticEvent<HTMLElement>;
export const Textarea = forwardRef<TextareaInstance, TextareaProps>(
  function TextareaControl(original, forwardedRef) {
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
      rows, resize, autoSize,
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
      emptyValue,
      emptyValues = [null, undefined, ""],
      textareaAttrs: _removedTextareaAttrs,
      onValueChange,
      onChange,
      onCommit,
      onClear,
      onFocus,
      onBlur,
      onKeyDown,
      onCompositionStart,
      onCompositionEnd,
      className,
      style,
      placeholder,
      id: _providedId,
      onClick,
      onClickCapture,
      ...native
    } = props as typeof props & { textareaAttrs?: unknown };
    const { t } = useI18n();
    const merged = useDecoratedInputGroup(props);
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
    const {input: node, attach: attachInput, editor} = useTextareaHandle(forwardedRef, instanceRef, editMode,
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
        const next = state.value === undefined ? displayText(initial.current, state.emptyValues) : state.display;
        current.current = { ...state, display: next };
        if (state.value === undefined) setLocal(initial.current);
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
    const blocked = merged.disabled || merged.readOnly;
    useLayoutEffect(() => {
      if (!blocked || !composingRef.current) return;
      interruptedComposition.current = true;
      composingRef.current = false;
      setComposing(false);
    }, [blocked]);
    const { canEdit, acceptEditorEvent, editorEvents } = useTextEditorEvents(
      forwardedRef, () => composingRef.current ? draft : current.current.display, native,
    );
    if (readPretty) {
      const text = display ? display : emptyText;
      return (
        <div className={["mp-textarea", "mp-textarea--read-pretty", "mp-field-presentation-host", className].filter(Boolean).join(" ")} style={style}>
          <div id={id} onClick={domClickHandler(onClick)} onClickCapture={domClickHandler(onClickCapture)} className={fieldReadClass(merged.size, settings.size)}
            aria-label={ariaLabel ?? native["aria-label"]}
            aria-labelledby={native["aria-labelledby"]}
            aria-describedby={native["aria-describedby"]}
            aria-busy={loading || native["aria-busy"]}>
            {renderRead ? renderRead(raw, text) : text}
            {loading && <Loading size="sm" className="mp-pending-feedback" aria-busy="true"/>}
          </div>
        </div>
      );
    }
    const overLimit = errorOnly && limit > 0 && count > limit;
    const normalize = (text: string) =>
      normalizeTextInputValue(text, {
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
      onValueChange?.(next);
      onChange?.(next, event);
    }
    function discardDisabledTextarea(field: HTMLTextAreaElement) {
      if (!field.matches(":disabled")) return false;
      editRevision.current++;
      if (composingRef.current) {
        interruptedComposition.current = true;
        composingRef.current = false;
        setComposing(false);
      }
      field.value = current.current.display;
      return true;
    }
    function process(event: SyntheticEvent<HTMLTextAreaElement>) {
      if (blocked || !acceptEditorEvent(event) || discardDisabledTextarea(event.currentTarget)) return;
      const input = event.currentTarget;
      const revision = ++editRevision.current;
      const { value: previousValue, display: previousDisplay } = current.current;
      const text = input.value;
      const restoreSelection = captureTextSelection(input);
      const next = normalize(text);
      if (node.current !== input || revision !== editRevision.current ||
        !acceptEditorEvent(event) || discardDisabledTextarea(input)) return;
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
    function change(event: ChangeEvent<HTMLTextAreaElement>) {
      if (blocked || discardDisabledTextarea(event.currentTarget)) return;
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
      const field = node.current;
      if (blocked || (field && discardDisabledTextarea(field)) || composingRef.current || canEdit?.() === false) return;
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
    function clearedValue(fallback: string | null) {
      return typeof emptyValue === "function" ? emptyValue() : emptyValue === undefined ? fallback : emptyValue;
    }
    if (editMode !== "direct") {
      const name = ariaLabel ?? native["aria-label"];
      const labelledBy = native["aria-labelledby"] ?? (name ? undefined : settings.labelId);
      return <div className={["mp-textarea", `mp-textarea--${editMode}`, "mp-field-presentation-host", className].filter(Boolean).join(" ")} style={style}>
        <FieldEditor intent="input" key={editMode} editorRef={editor} referenceEvents={{ onClick: domClickHandler(onClick), onClickCapture: domClickHandler(onClickCapture) }}
          options={{ ...props, editMode, open, defaultOpen, beforeCommit, onOpenChange, popupContainer,
            "aria-label": name, "aria-labelledby": labelledBy }}
          value={raw} text={display} blocked={blocked} id={id}
          clear={clearable ? () => clearedValue(defaultValue) : undefined} focusFieldAfterClear
          referenceLoading={loading} referenceFeedback={<InputPendingFeedback/>}
          normalize={next => modelModifiers?.trim ? next?.trim() ?? null : next}
          publish={(next, event) => { publish(next, event); onCommit?.(next, event); settings.notify?.("change"); }}
          renderField={(draftValue, update, pending, _confirm, _error, _select, _actions, _readDraft, canInteract) =>
            <FormFieldContext.Provider value={{ ...settings, notify: undefined, registerEmptyValues: undefined, status: undefined, feedbackStatus: undefined }}>
              <TextEditorContext.Provider value={{ input: attachInput, canEdit: () => canInteract(true) }}>
                <Textarea {...props} instanceRef={undefined} aria-labelledby={labelledBy} className={undefined}
                  style={undefined} editMode="direct" id={id} ref={attachInput} value={draftValue}
                  loading={pending || loading} onValueChange={undefined} onChange={value => update(value)}
                  onCommit={undefined} disabled={pending || merged.disabled}/>
              </TextEditorContext.Provider>
            </FormFieldContext.Provider>}
        />
      </div>;
    }
    const clear =
      !blocked && clearable && !!display ? (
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
            const next = clearedValue("");
            if (!canClear()) return;
            pendingCommit.current = modelValue(next);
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
    return (
      <div
        className={[
          "mp-textarea",
          resolveTextareaAutoSize(autoSize) && "mp-textarea--auto-size",
          merged.disabled && "mp-textarea--disabled",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        style={style}
        onClick={domClickHandler(onClick)}
        onClickCapture={domClickHandler(onClickCapture)}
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
          suffix={clear || suffix != null || settings.feedbackStatus ? <>{clear}{suffix}<InputFeedback status={settings.feedbackStatus} /></> : undefined}
          placeholder={placeholder}
          filled={!!display}
          focused={focused}
          composing={composing}
          loading={loading}
          loadingMode={loadingMode}
        >
          <NativeTextarea
            {...native}
            autoComplete="off"
            id={id}
            maxLength={undefined}
            inputRef={attachInput}
            autoSize={autoSize} rows={rows} resize={resize}
            value={composing ? draft : display}
            disabled={merged.disabled}
            readOnly={merged.readOnly}
            aria-label={
              ariaLabel ?? native["aria-label"]
            }
            aria-invalid={(overLimit ? "danger" : merged.status) === "danger" ? true : native["aria-invalid"]}
            aria-busy={loading || native["aria-busy"]}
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
              commit(event);
              onBlur?.(event);
              settings.notify?.("blur");
            }}
            onKeyDown={event => { if (acceptEditorEvent(event)) onKeyDown?.(event); }}
            onCompositionStart={(event) => {
              if (!acceptEditorEvent(event)) return;
              editRevision.current++;
              if (!blocked && !discardDisabledTextarea(event.currentTarget)) {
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
              if (discardDisabledTextarea(event.currentTarget)) {
                interruptedComposition.current = false;
                duplicate.current = composed;
              } else if (interruptedComposition.current) {
                interruptedComposition.current = false;
                duplicate.current = composed;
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
        {showWordLimit && limit > 0 && (
          <span className="mp-textarea__word-limit" aria-live="polite">
            {count}/{limit}
          </span>
        )}
      </div>
    );
  },
);
export default Textarea;
