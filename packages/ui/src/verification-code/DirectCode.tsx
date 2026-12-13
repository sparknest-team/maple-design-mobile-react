"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  Fragment,
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
  type SyntheticEvent,
} from "react";
import { Input, type InputProps } from "../input";
import {
  FormFieldContext,
  mergeDescription,
  useFormErrorDescription,
  useFormField,
} from "../form/context";
import {
  codeCharacters,
  codeLength,
  filterCode,
  removeCharacter,
  replaceCharacters,
  type VerificationCodeType,
  type VerificationCodeFormatter,
} from "./code-buffer";

export type VerificationCodeAlign = "start" | "center" | "end";
export type VerificationCodeVariant = InputProps["variant"];
export type VerificationCodeSeparator = (
  index: number,
  character: string,
) => ReactNode;
export interface VerificationCodeExpose {
  focus(index?: number): void;
  blur(): void;
  reset(): void;
}
export interface DirectCodeProps
  extends
    Omit<
      HTMLAttributes<HTMLDivElement>,
      "onChange" | "onInput" | "onPaste" | "defaultValue" | "children"
    >,
    Pick<
      InputProps,
      | "size"
      | "variant"
      | "status"
      | "disabled"
      | "readOnly"
      | "error"
    > {
  value?: string | null;
  defaultValue?: string;
  length?: number;
  type?: VerificationCodeType;
  masked?: boolean;
  maskSymbol?: string;
  autoFocus?: boolean;
  gutter?: number | string;
  align?: VerificationCodeAlign;
  allowPaste?: boolean;
  pasteTransform?: (text: string) => string;
  separator?: VerificationCodeSeparator;
  formatter?: VerificationCodeFormatter;
  ariaLabel?: string;
  onChange?: (value: string) => void;
  onInput?: (character: string, index: number, event: Event) => void;
  onFinish?: (value: string) => void;
  onPaste?: (value: string, event: ClipboardEvent) => void;
}
const base = "mp-verification-code";
const isolatedField = {};

export const DirectCode = forwardRef<VerificationCodeExpose, DirectCodeProps & { canInteract?: () => boolean }>(
  function DirectCode(
    {
      value,
      defaultValue = "",
      length = 6,
      type = "digit",
      masked,
      maskSymbol = "•",
      autoFocus,
      gutter,
      align = "center",
      allowPaste = true,
      pasteTransform,
      canInteract,
      separator,
      formatter,
      ariaLabel,
      size,
      variant,
      status,
      disabled,
      readOnly,
      error,
      onChange,
      onInput,
      onFinish,
      onPaste,
      onFocus,
      onBlur,
      onClick,
      onKeyDown,
      className,
      style,
      id,
      ...attrs
    },
    ref,
  ) {
    const { settings, controlId } = useFormField(id);
    const { describe } = useFormErrorDescription();
    const [inner, setInner] = useState(defaultValue);
    const count = codeLength(length),
      chars = codeCharacters(value === undefined ? inner : value, type, count),
      current = chars.join("");
    const inactive = disabled ?? settings.disabled,
      locked = readOnly ?? settings.readOnly,
      invalid = error ?? settings.invalid;
    const resolvedSize = size ?? settings.size ?? "md",
      resolvedStatus = status ?? settings.status,
      label = ariaLabel ?? attrs["aria-label"];
    const cells = useRef<(HTMLInputElement | null)[]>([]);
    const lifecycle = useRef({ mounted: false, generation: 0, composing: false, focused: false });
    const [cellRevision, setCellRevision] = useState(0);
    const fromGroup = (event: SyntheticEvent<HTMLDivElement>) =>
      lifecycle.current.mounted && event.nativeEvent.composedPath().includes(event.currentTarget);

    const displayed = (index: number) =>
      chars[index]
        ? masked
          ? Array.from(maskSymbol)[0] || "•"
          : chars[index]
        : "";
    const latest = useRef({ current, displayed, onFinish, count, inactive });
    useLayoutEffect(() => {
      latest.current = { current, displayed, onFinish, count, inactive };
    });
    useLayoutEffect(() => {
      const state = lifecycle.current;
      state.mounted = true;
      if (state.composing) {
        // Native Input keeps an active composition draft in its local state.
        state.composing = false;
        setCellRevision(revision => revision + 1);
      }
      return () => {
        state.mounted = false;
        state.generation++;
        state.focused = false;
      };
    }, []);
    function afterRender(activeGeneration: number, callback: () => void) {
      queueMicrotask(() => {
        if (lifecycle.current.mounted && activeGeneration === lifecycle.current.generation) callback();
      });
    }
    function focus(index?: number) {
      const state = latest.current;
      if (state.inactive || !lifecycle.current.mounted) return;
      const target = index ?? Array.from(state.current).length;
      const input = cells.current[Math.max(0, Math.min(target, state.count - 1))];
      input?.focus();
      if (input && (input.getRootNode() as Document | ShadowRoot).activeElement === input) input.select();
    }
    function submit(
      next: string,
      index: number,
      event?: Event,
      focusIndex?: number,
    ) {
      if (!lifecycle.current.mounted || canInteract?.() === false) return;
      const activeGeneration = lifecycle.current.generation;
      const changed = !inactive && !locked && next !== current;
      if (changed) {
        if (event) {
          onInput?.(Array.from(next)[index] ?? "", index, event);
          if (canInteract?.() === false) return;
          settings.notify?.("input");
        }
        if (value === undefined) setInner(next);
        onChange?.(next);
        settings.notify?.("change");
      }
      afterRender(activeGeneration, () => {
        const state = latest.current;
        cells.current.forEach((input, i) => {
          if (input) input.value = state.displayed(i);
        });
        if (next !== state.current) return;
        if (changed && Array.from(next).length === state.count)
          state.onFinish?.(next);
        if (focusIndex !== undefined && activeGeneration === lifecycle.current.generation)
          focus(focusIndex);
      });
    }
    function replace(index: number, text: string, event: Event) {
      if (canInteract?.() === false) return;
      const edit = replaceCharacters(
        chars,
        index,
        text,
        type,
        count,
        formatter,
      );
      submit(edit.value, edit.index, event, edit.focusIndex);
    }
    useImperativeHandle(ref, () => ({
      focus,
      blur: () => cells.current.forEach((el) => el?.blur()),
      reset: () => {
        if (!lifecycle.current.composing) submit("", 0);
      },
    }));
    const initialFocus = useRef(autoFocus);
    useLayoutEffect(() => {
      if (!initialFocus.current) return;
      initialFocus.current = false;
      focus();
    }, []);
    return (
      <div
        {...attrs}
        id={controlId}
        role="group"
        aria-label={label}
        aria-describedby={describe(mergeDescription(attrs["aria-describedby"]))}
        className={[
          base,
          base + "--size-" + resolvedSize,
          resolvedStatus && base + "--status-" + resolvedStatus,
          (gutter === 0 || (typeof gutter === "string" && /^0(?:px)?$/i.test(gutter.trim()))) && base + "--compact",
          base +
            "--align-" +
            (["start", "center", "end"].includes(align) ? align : "center"),
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        style={
          {
            ...(gutter !== undefined
              ? {
                  "--mp-verification-code-gutter":
                    typeof gutter === "number" ? gutter + "px" : gutter,
                }
              : {}),
            ...style,
          } as CSSProperties
        }
        onClick={(e) => {
          if (!inactive && fromGroup(e)) onClick?.(e);
        }}
        onFocus={(e) => {
          if (fromGroup(e) && !lifecycle.current.focused) {
            lifecycle.current.focused = true;
            if (e.currentTarget.contains(e.relatedTarget)) return;
            onFocus?.(e);
            settings.notify?.("focus");
          }
        }}
        onBlur={(e) => {
          if (fromGroup(e) && !e.currentTarget.contains(e.relatedTarget) && lifecycle.current.focused) {
            lifecycle.current.focused = false;
            onBlur?.(e);
            settings.notify?.("blur");
          }
        }}
        onKeyDown={(e) => { if (fromGroup(e)) onKeyDown?.(e); }}
        onCompositionStartCapture={(e) => {
          if (fromGroup(e)) lifecycle.current.composing = true;
        }}
        onCompositionEndCapture={(e) => {
          if (fromGroup(e)) lifecycle.current.composing = false;
        }}
        onPaste={(e) => {
          if (!fromGroup(e)) return;
          e.preventDefault();
          if (inactive || locked || lifecycle.current.composing || !allowPaste || canInteract?.() === false) return;
          const raw = e.clipboardData?.getData("text") ?? "";
          const text = filterCode(
            pasteTransform ? pasteTransform(raw) : raw,
            type,
          );
          if (canInteract?.() === false) return;
          onPaste?.(text, e.nativeEvent);
          const target = e.target as HTMLElement;
          replace(
            Number(
              target.closest("[data-index]")?.getAttribute("data-index") ?? 0,
            ),
            text,
            e.nativeEvent,
          );
        }}
      >
        <FormFieldContext.Provider value={isolatedField}>
          <div key={cellRevision} className={base + "__cells"} dir="ltr">
            {Array.from({ length: count }, (_, i) => {
              const between =
                i < count - 1 ? separator?.(i, chars[i] ?? "") : null;
              return (
                <Fragment key={i}>
                  <div className={base + "__cell"} data-index={i}>
                    <Input
                      ref={(el) => {
                        cells.current[i] = el;
                      }}
                      value={displayed(i)}
                      editMode="direct"
                      size={resolvedSize}
                      variant={variant}
                      status={resolvedStatus}
                      disabled={inactive}
                      readOnly={locked}
                      error={invalid}
                      hint={false}
                      clearable={false}
                      ariaLabel={
                        label ? label + " " + (i + 1) + "/" + count : undefined
                      }
                      inputMode={type === "text" || type === "alphanumeric" ? "text" : "numeric"}
                      aria-invalid={attrs["aria-invalid"]}
                      onFocus={(e) => e.currentTarget.select()}
                      onChange={(text, e) => {
                        if (!text) {
                          const edit = removeCharacter(chars, i);
                          submit(edit.value, i, e.nativeEvent);
                          return;
                        }
                        const ev = e.nativeEvent as InputEvent;
                        const single =
                          ev.inputType === "insertText" &&
                          ev.data &&
                          Array.from(ev.data).length === 1;
                        replace(
                          i,
                          ev.data &&
                            (masked || single || ev.type === "compositionend")
                            ? ev.data
                            : text,
                          ev,
                        );
                      }}
                      onKeyDown={(e) => {
                        if (
                          inactive ||
                          canInteract?.() === false ||
                          lifecycle.current.composing ||
                          e.nativeEvent.isComposing ||
                          e.keyCode === 229
                        )
                          return;
                        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                          e.preventDefault();
                          focus(i + (e.key === "ArrowLeft" ? -1 : 1));
                          return;
                        }
                        if (
                          !locked &&
                          (e.key === "Backspace" || e.key === "Delete")
                        ) {
                          e.preventDefault();
                          const edit = removeCharacter(
                            chars,
                            i,
                            e.key === "Backspace",
                          );
                          const activeGeneration = lifecycle.current.generation;
                          submit(edit.value, edit.index, e.nativeEvent);
                          afterRender(activeGeneration, () => focus(edit.index));
                        }
                      }}
                    />
                  </div>
                  {between != null && between !== false && between !== "" && (
                    <span className={base + "__separator"}>{between}</span>
                  )}
                </Fragment>
              );
            })}
          </div>
        </FormFieldContext.Provider>
      </div>
    );
  },
);
