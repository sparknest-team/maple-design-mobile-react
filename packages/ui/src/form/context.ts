"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { createContext, useContext, useId, useInsertionEffect, useRef } from "react";
import type { ReportFeedback } from "./nested-feedback";
import type { ValidateTrigger } from "./validate-trigger";
import type { EditorOptions } from "../_components/FieldEditor";
import type { ComponentSize, SemanticStatus } from "../utils/constants";

export interface FormFieldSettings {
  disabled?: boolean;
  readOnly?: boolean;
  size?: ComponentSize;
  editMode?: EditorOptions<string>["editMode"];
  readPretty?: boolean;
  emptyValues?: readonly unknown[];
  emptyText?: string;
}
export type FormLayout = "horizontal" | "vertical" | "inline";
export const FormLayoutContext = createContext<FormLayout | undefined>(undefined);
export interface OpenEditor { field?: string; focus(): void; reset(): void }
export interface FieldState extends FormFieldSettings {
  status?: SemanticStatus;
  layout?: FormLayout;
  labelId?: string;
  hasOuterLabel?: boolean;
  labelTarget?: string;
  descriptionId?: string;
  descriptionText?: string;
  invalid?: boolean;
  feedbackStatus?: "success" | "warning" | "error" | "validating";
  reportFeedback?: ReportFeedback;
  field?: string;
  validationMessage?: string;
  validateDraft?: (value: unknown, signal: AbortSignal, allowInvalid?: boolean) => Promise<boolean>;
  clearDraftError?: () => void;
  registerOpenEditor?: (editor: OpenEditor) => () => void;
  notify?: (trigger: ValidateTrigger) => void;
  register?: (id: string) => () => void;
  registerEmptyValues?: (read: () => readonly unknown[] | undefined) => () => void;
}
export const FormFieldContext = createContext<FieldState>({});

export function useFormField(id?: string) {
  const settings = useContext(FormFieldContext);
  const generated = useId();
  const controlId = id ?? generated;
  const register = settings.register;
  useLayoutEffect(() => register?.(controlId), [register, controlId]);
  return { settings: settings.labelTarget && settings.labelTarget !== controlId ? { ...settings, labelId: undefined } : settings, controlId };
}

export function useFieldEmptyValues(
  settings: FieldState, emptyValues?: readonly unknown[], enabled = true,
) {
  const resolved = emptyValues ?? settings.emptyValues;
  const current = useRef(resolved);
  const register = enabled ? settings.registerEmptyValues : undefined;
  // Keep the committed field policy available while Activity disconnects layout effects.
  useInsertionEffect(() => { current.current = resolved; }, [resolved]);
  useInsertionEffect(() => register?.(() => current.current), [register]);
}

export function useRangeFieldLabel(controlId: string) {
  const { labelTarget, labelId } = useContext(FormFieldContext);
  return !labelTarget || labelTarget === controlId || labelTarget === controlId + "-1" ? labelId : undefined;
}

export function mergeDescription(existing?: string, field?: string) {
  return [...new Set([existing, field].filter(Boolean).join(" ").split(/[ \t\n\f\r]+/).filter(Boolean))].join(" ") || undefined;
}

interface EditorDescription {
  sourceId: string;
  localId: string;
}

export const EditorDescriptionContext = createContext<EditorDescription | undefined>(undefined);

export function replaceFormDescription(value: string | undefined, { sourceId, localId }: EditorDescription) {
  return mergeDescription(value?.split(/[ \t\n\f\r]+/).filter(id => id !== sourceId).join(" "), localId);
}

export function useFormErrorDescription() {
  const sourceId = useContext(FormFieldContext).descriptionId;
  const editor = useContext(EditorDescriptionContext);
  const replacement = editor?.sourceId === sourceId ? editor : undefined;
  const errorId = replacement?.localId ?? sourceId;
  return {
    errorId,
    describe(value?: unknown) {
      if (replacement) return replaceFormDescription(typeof value === "string" ? value : undefined, replacement);
      const ids = typeof value === "string" ? value.split(/[ \t\n\f\r]+/).filter(Boolean) : [];
      if (errorId && !ids.includes(errorId)) ids.push(errorId);
      return ids.join(" ") || undefined;
    },
  };
}
