"use client";
import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type SyntheticEvent,
  type ChangeEvent,
} from "react";
import { FieldDecorator } from "../_components/FieldDecorator";
import { normalizeTextInputValue } from "../utils/text-input-value";
import { useInputGroup } from "./context";
import type { InputProps, InputInstance } from "./props";
type EditEvent =
  SyntheticEvent<HTMLInputElement> | SyntheticEvent<HTMLButtonElement>;
export const Input = forwardRef<InputInstance, InputProps>(
  function Input(props, forwardedRef) {
    const {
      value,
      defaultValue = "",
      type = "text",
      size: _size,
      variant: _variant,
      disabled: _disabled,
      readOnly: _readOnly,
      hint: _hint,
      error = false,
      clearable = false,
      line = true,
      prefix,
      suffix,
      textColor,
      focusColor,
      blurColor,
      ariaLabel,
      loading = false,
      loadingMode = "default",
      maxLength = 0,
      showWordLimit = false,
      wordLength,
      wordSlice,
      modelModifiers,
      emptyValue = "",
      emptyValues = [null, undefined, ""],
      inputAttrs,
      onChange,
      onCommit,
      onClear,
      onPressEnter,
      onFocus,
      onBlur,
      onKeyDown,
      onCompositionStart,
      onCompositionEnd,
      className,
      style,
      placeholder,
      id: providedId,
      ...native
    } = props;
    const merged = useInputGroup(props);
    const initial = useRef(defaultValue);
    const [local, setLocal] = useState<string | null>(defaultValue);
    const raw = value !== undefined ? value : local;
    const display = emptyValues.some((item) => Object.is(item, raw))
      ? ""
      : (raw ?? "");
    const [draft, setDraft] = useState(display);
    const [composing, setComposing] = useState(false);
    const composingRef = useRef(false),
      duplicate = useRef<string | undefined>(undefined);
    const [focused, setFocused] = useState(false);
    const node = useRef<HTMLInputElement | null>(null);
    const generatedId = useId(),
      id = providedId ?? inputAttrs?.id ?? generatedId;
    const baseline = useRef<string | null>(display);
    const pendingCommit = useRef<string | null | undefined>(undefined);
    const previousExternal = useRef(value),
      requested = useRef<string | null | undefined>(undefined);
    const current = useRef({
      display,
      value,
      disabled: merged.disabled,
      readOnly: merged.readOnly,
    });
    current.current = {
      display,
      value,
      disabled: merged.disabled,
      readOnly: merged.readOnly,
    };
    useEffect(() => {
      if (value !== previousExternal.current) {
        if (value === pendingCommit.current || value !== requested.current) {
          baseline.current = display;
          pendingCommit.current = undefined;
        }
        if (value !== requested.current) {
          composingRef.current = false;
          setComposing(false);
          duplicate.current = undefined;
        }
        previousExternal.current = value;
        requested.current = undefined;
      }
    }, [value, display]);
    useEffect(() => {
      const form = node.current?.form;
      if (!form) return;
      let active = true;
      const reset = (event: Event) =>
        queueMicrotask(() => {
          if (!active || event.defaultPrevented) return;
          const next =
            current.current.value === undefined
              ? initial.current
              : current.current.display;
          setLocal(next);
          setDraft(next);
          setComposing(false);
          composingRef.current = false;
          duplicate.current = undefined;
          baseline.current = next;
          if (node.current) node.current.value = next;
        });
      form.addEventListener("reset", reset);
      return () => {
        active = false;
        form.removeEventListener("reset", reset);
      };
    }, [native.form]);
    const limit = typeof maxLength === "number" ? maxLength : maxLength.length;
    const count = wordLength?.(display) ?? display.length;
    const overLimit =
      typeof maxLength === "object" &&
      maxLength.errorOnly &&
      limit > 0 &&
      count > limit;
    const blocked = merged.disabled || merged.readOnly;
    const normalize = (text: string) =>
      normalizeTextInputValue(text, {
        numeric: type === "number",
        maxLength: limit,
        errorOnly: typeof maxLength === "object" && maxLength.errorOnly,
        wordLength,
        wordSlice,
      });
    function publish(next: string | null, event: EditEvent) {
      requested.current = next;
      if (value === undefined) setLocal(next);
      onChange?.(next, event);
    }
    function process(event: SyntheticEvent<HTMLInputElement>) {
      if (blocked) return;
      const input = event.currentTarget,
        text = input.value;
      const next = normalize(text),
        start = input.selectionStart,
        end = input.selectionEnd;
      if (next !== text) {
        input.value = next;
        if (start !== null && end !== null) {
          const tail = text.slice(end),
            head = text.slice(0, start);
          const nextEnd =
            tail && next.endsWith(tail)
              ? next.length - tail.length
              : Math.min(end, next.length);
          const nextStart = next.startsWith(head)
            ? Math.min(start, nextEnd)
            : Math.max(0, nextEnd - (end - start));
          input.setSelectionRange(nextStart, nextEnd);
        }
      }
      publish(next, event);
    }
    function change(event: ChangeEvent<HTMLInputElement>) {
      if (blocked) return;
      if (
        composingRef.current ||
        (event.nativeEvent as InputEvent).isComposing
      ) {
        setDraft(event.currentTarget.value);
        return;
      }
      if (duplicate.current !== undefined) {
        const duplicateValue = duplicate.current;
        duplicate.current = undefined;
        if (event.currentTarget.value === duplicateValue) return;
      }
      process(event);
    }
    function commit(event: EditEvent) {
      if (blocked || composingRef.current) return;
      const next = modelModifiers?.trim ? display.trim() : display;
      if (next !== display) publish(next, event);
      if (next !== baseline.current) {
        baseline.current = next;
        onCommit?.(next, event);
      }
    }
    const clear =
      !blocked && clearable && !composing && !!display ? (
        <button
          type="button"
          className="mp-field-decorator__clear-btn"
          aria-label="清空"
          onMouseDown={(event) => event.preventDefault()}
          onClick={(event) => {
            event.stopPropagation();
            const next =
              typeof emptyValue === "function" ? emptyValue() : emptyValue;
            pendingCommit.current = next;
            onClear?.(event);
            publish(next, event);
            if (next !== raw) {
              baseline.current =
                value === undefined
                  ? emptyValues.some((item) => Object.is(item, next))
                    ? ""
                    : (next ?? "")
                  : display;
              onCommit?.(next, event);
            }
            node.current?.focus();
            baseline.current =
              value === undefined
                ? emptyValues.some((item) => Object.is(item, next))
                  ? ""
                  : (next ?? "")
                : display;
          }}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="7" fill="currentColor" opacity=".2" />
            <path
              d="m5.5 5.5 5 5m0-5-5 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </svg>
        </button>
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
        onMouseDown={(event) => {
          if (
            merged.disabled ||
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
          id={id}
          prefix={prefix}
          suffix={
            clear || (showWordLimit && limit > 0) || suffix != null
              ? tail
              : undefined
          }
          placeholder={placeholder}
          filled={!!display}
          focused={focused}
          composing={composing}
          line={line}
          error={error || !!overLimit}
          loading={loading}
          loadingMode={loadingMode}
          textColor={textColor}
          focusColor={focusColor}
          blurColor={blurColor}
        >
          <input
            {...inputAttrs}
            {...native}
            id={id}
            maxLength={undefined}
            ref={(element) => {
              node.current = element;
              if (typeof forwardedRef === "function") forwardedRef(element);
              else if (forwardedRef) forwardedRef.current = element;
            }}
            className="mp-input__inner"
            value={composing ? draft : display}
            type={type === "number" ? "text" : type}
            inputMode={
              type === "number"
                ? "decimal"
                : (native.inputMode ?? inputAttrs?.inputMode)
            }
            disabled={merged.disabled}
            readOnly={merged.readOnly}
            aria-label={
              ariaLabel ?? native["aria-label"] ?? inputAttrs?.["aria-label"]
            }
            aria-invalid={
              error ||
              overLimit ||
              native["aria-invalid"] ||
              inputAttrs?.["aria-invalid"] ||
              undefined
            }
            aria-busy={loading || undefined}
            placeholder={merged.hint ? undefined : placeholder}
            onChange={change}
            onFocus={(event) => {
              baseline.current = display;
              setFocused(true);
              onFocus?.(event);
            }}
            onBlur={(event) => {
              setFocused(false);
              commit(event);
              onBlur?.(event);
            }}
            onKeyDown={(event) => {
              onKeyDown?.(event);
              if (
                !event.defaultPrevented &&
                event.key === "Enter" &&
                !blocked &&
                !composingRef.current &&
                !event.nativeEvent.isComposing &&
                event.keyCode !== 229
              ) {
                commit(event);
                onPressEnter?.(event);
              }
            }}
            onCompositionStart={(event) => {
              if (!blocked) {
                composingRef.current = true;
                setDraft(event.currentTarget.value);
                setComposing(true);
              }
              onCompositionStart?.(event);
            }}
            onCompositionEnd={(event) => {
              if (composingRef.current) {
                composingRef.current = false;
                setComposing(false);
                if (!blocked) {
                  process(event);
                  duplicate.current = normalize(event.currentTarget.value);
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
export default Input;
