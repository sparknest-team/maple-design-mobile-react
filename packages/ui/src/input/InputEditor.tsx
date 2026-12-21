"use client";
import type { ComponentType, Ref, SyntheticEvent } from "react";
import { FieldEditor, type FieldEditorHandle } from "../_components/FieldEditor";
import { LoadingIndicator } from "../_components/LoadingIndicator";
import type { InputProps } from "./props";

type Value = string | null;
type EditEvent = SyntheticEvent<HTMLInputElement> | SyntheticEvent<HTMLButtonElement>;
interface EditorProps {
  editorRef: Ref<FieldEditorHandle>;
  options: InputProps;
  value: Value;
  text: string;
  id: string;
  blocked: boolean;
  publish: (value: Value, event: EditEvent) => void;
  field: ComponentType<EditorFieldProps>;
  inputRef: Ref<HTMLInputElement>;
}
export interface EditorFieldProps {
  options: InputProps;
  id: string;
  inputRef: Ref<HTMLInputElement>;
  draft: Value;
  update: (value: Value) => void;
  pending: boolean;
  confirm: (event: EditEvent) => void;
  canEdit: () => boolean;
}

export function InputPendingFeedback() {
  return <span className="mp-pending-feedback" aria-hidden="true"><LoadingIndicator size="sm"/></span>;
}

function textEditorClear(options: Pick<InputProps, "clearable" | "loading" | "emptyValues" | "emptyValue" | "onClear">) {
  if (!options.clearable || options.loading) return undefined;
  return (draft: Value, event: React.MouseEvent<HTMLButtonElement>) => {
    if (!draft || options.emptyValues?.some(item => Object.is(item, draft))) return draft;
    options.onClear?.(event);
    const empty = options.emptyValue;
    return typeof empty === "function" ? empty() : empty === undefined ? "" : empty;
  };
}

export function InputEditor({ editorRef, options, value, text, blocked, id, publish, field: Field, inputRef }: EditorProps) {
  return <FieldEditor intent="input" editorRef={editorRef} options={options} value={value} text={text} blocked={blocked} id={id} publish={publish}
    referenceLoading={options.loading} referenceFeedback={<InputPendingFeedback/>}
    focusFieldAfterClear
    clear={textEditorClear(options)}
    normalize={draft => options.modelModifiers?.trim ? draft?.trim() ?? null : draft}
    renderField={(draft, update, pending, confirm, _error, _select, _actions, _readDraft, canInteract) =>
      <Field options={options} id={id} inputRef={inputRef} draft={draft} update={update} pending={pending} confirm={confirm} canEdit={() => canInteract(true)}/>} />;
}
