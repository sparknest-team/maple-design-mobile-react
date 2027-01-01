"use client";
import { useControlledWarning } from "../_utils/use-controlled-warning";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { verificationCodeProps } from "./props";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useContext,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { FieldEditor, type EditorOptions } from "../_components/FieldEditor";
import { fieldReadClass } from "../_components/field-edit-mode";
import { FormFieldContext, mergeDescription, useFieldEmptyValues } from "../form/context";
import {
  DirectCode,
  type DirectCodeProps,
  type VerificationCodeExpose,
} from "./DirectCode";
import { codeCharacters, codeLength } from "./code-buffer";

type Value = string | null;
export interface VerificationCodeProps
  extends Omit<DirectCodeProps, "onChange">, EditorOptions<Value> {
  onChange?: (value: Value) => void;
  clearable?: boolean;
  readPretty?: boolean;
  emptyText?: string;
  emptyValue?: Value | (() => Value);
  emptyValues?: readonly unknown[];
  renderRead?: (scope: { value: Value; text: string }) => ReactNode;
}
export type VerificationCodeInstance = VerificationCodeExpose;
export type VerificationCodeEmits = Pick<
  VerificationCodeProps,
  | "onChange"
  | "onFinish"
  | "onInput"
  | "onPaste"
  | "onClick"
  | "onFocus"
  | "onBlur"
  | "onOpenChange"
>;
export type VerificationCodeSlots = Pick<
  VerificationCodeProps,
  "renderRead" | "separator"
>;
const VerificationCodeComponent = forwardRef<
  VerificationCodeInstance,
  VerificationCodeProps
>(function VerificationCode(
  {
    value,
    defaultValue = "",
    onChange,
    onFinish,
    editMode,
    readPretty,
    emptyValue,
    emptyValues,
    emptyText,
    renderRead,
    clearable,
    open,
    defaultOpen = false,
    onOpenChange,
    popupContainer,
    beforeCommit,
    placeholder,
    ...props
  },
  ref,
) {
  const form = useContext(FormFieldContext);
  useFieldEmptyValues(form, emptyValues);
  const register = form.register;
  const [local, setLocal] = useState<Value>(defaultValue),
    raw = value === undefined ? local : value;
  const [openRequest, setOpenRequest] = useState({ open: defaultOpen });
  const visible = open ?? openRequest.open,
    mode = editMode ?? form.editMode ?? "direct",
    pretty = readPretty ?? form.readPretty;
  const disabled = props.disabled ?? form.disabled,
    readOnly = props.readOnly ?? form.readOnly,
    blocked = !!(disabled || readOnly || pretty);
  useControlledWarning({
    component: "VerificationCode",
    controlled: value !== undefined,
    hasOnChange: Boolean(onChange),
    interactive: !blocked,
  });
  const generated = useId(),
    id = props.id ?? generated;
  const direct = useRef<VerificationCodeExpose>(null);
  const deferred = useRef<
    ((field: VerificationCodeExpose) => void) | undefined
  >(undefined);
  const methodEpoch = useRef(0);
  function retireMethod() {
    deferred.current = undefined;
    methodEpoch.current++;
  }
  useLayoutEffect(() => {
    if (!visible || blocked || mode === "direct") retireMethod();
  }, [visible, blocked, mode, openRequest]);
  useLayoutEffect(() => () => retireMethod(), []);
  const completed = useRef<string | undefined>(undefined);
  const [proposal, setProposal] = useState<string>();
  useLayoutEffect(() => {
    if (proposal === undefined) return;
    setProposal(undefined);
    if (!blocked && raw === proposal) onFinish?.(proposal);
  }, [proposal, raw, blocked, onFinish]);
  useLayoutEffect(() => {
    if (mode === "direct" && !pretty) return;
    return register?.(id);
  }, [register, id, mode, pretty]);
  function updateOpen(next: boolean) {
    completed.current = undefined;
    if (!next) retireMethod();
    setOpenRequest({ open: next });
    onOpenChange?.(next);
  }
  function invoke(fn: (field: VerificationCodeExpose) => void) {
    retireMethod();
    if (pretty || disabled || (mode !== "direct" && readOnly)) return;
    if (direct.current) {
      fn(direct.current);
      return;
    }
    if (mode !== "direct" && !blocked) {
      deferred.current = fn;
      updateOpen(true);
    }
  }
  const methods = useRef<VerificationCodeExpose | null>(null);
  useLayoutEffect(() => {
    methods.current = {
      focus: (index) => invoke((field) => field.focus(index)),
      reset: () => {
        if (!readOnly) invoke((field) => field.reset());
      },
      blur: () => {
        retireMethod();
        direct.current?.blur();
      },
    };
    return () => { methods.current = null; };
  });
  useImperativeHandle(ref, () => ({
    focus: (index) => methods.current?.focus(index),
    reset: () => methods.current?.reset(),
    blur: () => methods.current?.blur(),
  }), []);
  function publish(next: Value) {
    if (value === undefined) setLocal(next);
    onChange?.(next);
  }
  if (!pretty && mode === "direct")
    return (
      <DirectCode
        {...props}
        id={id}
        ref={direct}
        value={raw}
        onChange={publish}
        onFinish={onFinish}
      />
    );
  const isEmpty = (
    emptyValues ??
    form.emptyValues ?? [null, undefined, ""]
  ).includes(raw);
  const chars = codeCharacters(
    raw,
    props.type ?? "digit",
    codeLength(props.length),
  );
  const text = isEmpty
    ? (emptyText ?? form.emptyText ?? "-")
    : props.masked
      ? (Array.from(props.maskSymbol ?? "•")[0] || "•").repeat(chars.length)
      : chars.join("");
  const description = mergeDescription(
    props["aria-describedby"],
    form.descriptionId,
  );
  if (pretty)
    return (
      <div
        id={id}
        role="group"
        className={fieldReadClass(props.size, form.size, props.className)}
        style={props.style}
        aria-label={props.ariaLabel ?? props["aria-label"]}
        aria-labelledby={props["aria-labelledby"] ?? form.labelId}
        aria-describedby={description}
      >
        {renderRead ? renderRead({ value: raw, text }) : text}
      </div>
    );
  return (
    <div className={["mp-verification-code", `mp-verification-code--${mode}`, "mp-field-presentation-host", props.className].filter(Boolean).join(" ")} style={props.style}>
    <FieldEditor
      intent="input"
      options={{
        editMode: mode,
        open: visible,
        onOpenChange: updateOpen,
        beforeCommit,
        popupContainer,
        placeholder,
        "aria-label": props.ariaLabel ?? props["aria-label"],
        "aria-labelledby": props["aria-labelledby"] ?? form.labelId,
        "aria-describedby": description,
      }}
      id={id}
      value={raw}
      text={text}
      blocked={blocked}
      clear={
        clearable
          ? () => {
              completed.current = undefined;
              if (typeof emptyValue === "function") return emptyValue();
              return emptyValue === undefined ? defaultValue : emptyValue;
            }
          : undefined
      }
      publish={(next) => {
        if (next !== null && completed.current === next) setProposal(next);
        publish(next);
        form.notify?.("change");
      }}
      renderField={(draft, update, pending, _confirm, _error, _select, _actions, _readDraft, canInteract) => (
        <FormFieldContext.Provider value={{ descriptionId: form.descriptionId }}>
          <DirectCode
            {...props}
            id={id}
            size={props.size ?? form.size}
            status={props.status}
            aria-describedby={props["aria-describedby"]}
            ref={(field) => {
              direct.current = field;
              if (field && deferred.current) {
                const run = deferred.current;
                const epoch = methodEpoch.current;
                deferred.current = undefined;
                queueMicrotask(() => {
                  if (methodEpoch.current === epoch && direct.current === field)
                    run(field);
                });
              }
            }}
            readOnly={pending || readOnly}
            canInteract={canInteract}
            value={draft}
            onChange={(next) => {
              completed.current =
                Array.from(next).length === codeLength(props.length)
                  ? next
                  : undefined;
              update(next);
            }}
          />
        </FormFieldContext.Provider>
      )}
    />
    </div>
  );
});

export const VerificationCode = withPropsDefaults<VerificationCodeProps, VerificationCodeInstance>(
  VerificationCodeComponent, verificationCodeProps,
);
