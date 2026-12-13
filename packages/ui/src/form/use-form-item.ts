"use client";
import { useContext, useMemo } from "react";
import type { ComponentSize, SemanticStatus } from "../utils/constants";
import { FormFieldContext } from "./context";

export interface UseFormItemOptions {
  disabled?: boolean;
  readOnly?: boolean;
  readonly?: boolean;
  size?: ComponentSize;
  status?: SemanticStatus;
  error?: boolean;
  formDisabled?: boolean;
  formReadonly?: boolean;
  formSize?: ComponentSize;
  uninject?: boolean;
}

export function useFormItem(options: UseFormItemOptions = {}) {
  const context = useContext(FormFieldContext);
  const settings = options.uninject ? undefined : context;
  const item = settings?.notify ? settings : undefined;
  const notify = item?.notify;
  const eventHandlers = useMemo(() => notify ? {
    onChange: (_event?: unknown) => notify("change"),
    onInput: (_event?: unknown) => notify("input"),
    onFocus: (_event?: unknown) => notify("focus"),
    onBlur: (_event?: unknown) => notify("blur"),
    onClear: (_event?: unknown) => notify("clear"),
  } : {}, [notify]);
  const formItem = useMemo(() => item && notify ? {
    error: Boolean(item.invalid),
    errorMessage: item.validationMessage ?? "",
    disabled: Boolean(item.disabled),
    readonly: Boolean(item.readOnly),
    size: item.size,
    status: item.status,
    hasOuterLabel: Boolean(item.hasOuterLabel ?? item.labelId),
    feedback: item.feedbackStatus,
    eventHandlers,
    validateWithTrigger: notify,
  } : null, [item, notify, eventHandlers]);

  return {
    formItem,
    mergedDisabled: options.disabled ?? formItem?.disabled ?? options.formDisabled ?? settings?.disabled ?? false,
    mergedReadonly: options.readOnly ?? options.readonly ?? formItem?.readonly ?? options.formReadonly ?? settings?.readOnly ?? false,
    mergedSize: options.size ?? formItem?.size ?? options.formSize ?? settings?.size ?? "md",
    mergedStatus: options.status ?? formItem?.status,
    mergedError: options.error ?? formItem?.error ?? false,
    errorMessage: formItem?.errorMessage ?? "",
    hasOuterLabel: formItem?.hasOuterLabel ?? false,
    feedback: formItem?.feedback,
    eventHandlers,
  };
}
