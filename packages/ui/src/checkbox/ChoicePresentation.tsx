"use client";
import {
  useContext,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";
import { FieldEditor, type EditorOptions, type FieldEditorHandle } from "../_components/FieldEditor";
import { fieldReadClass } from "../_components/field-edit-mode";
import { FormFieldContext, mergeDescription } from "../form/context";
import type { CheckboxOption } from "./choice-options";

export type ChoiceModel =
  string | number | boolean | (string | boolean | number)[] | null;
export interface ChoicePresentationProps<V> extends EditorOptions<V> {
  readPretty?: boolean;
  renderRead?: (value: V, text: string) => ReactNode;
  emptyText?: string;
  emptyValues?: readonly unknown[];
  clearable?: boolean;
  emptyValue?: V | (() => V);
}
export function splitPresentation<V, P extends ChoicePresentationProps<V>>(
  props: P,
) {
  const {
    editMode,
    readPretty,
    renderRead,
    emptyText,
    emptyValues,
    clearable,
    emptyValue,
    open,
    defaultOpen,
    onOpenChange,
    beforeCommit,
    popupContainer,
    placeholder,
    ...control
  } = props;
  return {
    control,
    presentation: {
      editMode,
      readPretty,
      renderRead,
      emptyText,
      emptyValues,
      clearable,
      emptyValue,
      open,
      defaultOpen,
      onOpenChange,
      beforeCommit,
      popupContainer,
      placeholder,
    },
  };
}
export function useChoiceModel<V extends ChoiceModel>(
  controlled: V | undefined,
  initial: V,
  onChange?: (value: V, event?: Event) => void,
  onValueChange?: (value: V) => void,
) {
  const [local, setLocal] = useState<V>(() =>
    Array.isArray(initial) ? ([...initial] as V) : initial,
  );
  const localValue = useRef(local);
  const resetValue = useRef(local);
  const revision = useRef(0);
  const current = controlled === undefined ? local : controlled;
  const readCurrent = () => controlled === undefined ? localValue.current : controlled;
  function accept(next: V) {
    if (Object.is(next, localValue.current)) return next;
    const accepted = Array.isArray(next) ? ([...next] as V) : next;
    localValue.current = accepted;
    setLocal(accepted);
    return accepted;
  }
  function restoreDefault(select?: (initial: V, current: V) => V) {
    if (controlled !== undefined) return controlled;
    return accept(select ? select(resetValue.current, localValue.current) : resetValue.current);
  }
  function publish(next: V, event?: Event) {
    revision.current++;
    if (controlled === undefined) accept(next);
    onValueChange?.(next);
    onChange?.(next, event);
  }
  return { current, readCurrent, restoreDefault, readRevision: () => revision.current, publish };
}
function format(value: string | number | boolean) {
  return typeof value === "boolean" ? (value ? "✓" : "—") : String(value);
}
export function ChoicePresentation<V extends ChoiceModel>({
  presentation,
  editorRef,
  value,
  publish,
  id,
  attrs,
  blocked,
  hostClass,
  choices,
  clearFallback,
  resetControlOnClose,
  renderControl,
}: {
  presentation: ChoicePresentationProps<V>;
  editorRef?: Ref<FieldEditorHandle>;
  value: V;
  publish: (v: V, event?: Event) => void;
  id: string;
  attrs: Pick<
    HTMLAttributes<HTMLElement>,
    | "style"
    | "className"
    | "aria-label"
    | "aria-labelledby"
    | "aria-describedby"
  >;
  blocked: boolean;
  hostClass?: string;
  choices?: readonly CheckboxOption[];
  clearFallback: V;
  resetControlOnClose?: boolean;
  renderControl: (
    value: V,
    update: (next: V) => void,
    pending: boolean,
    readDraft: () => V,
    canInteract: (allowComposition?: boolean) => boolean,
  ) => ReactNode;
}) {
  const form = useContext(FormFieldContext);
  const {
    readPretty,
    renderRead,
    emptyText = form.emptyText ?? "-",
    emptyValues = form.emptyValues ?? [null, undefined, ""],
    emptyValue,
    clearable,
    ...options
  } = presentation;
  const empty =
    emptyValues.includes(value) || (Array.isArray(value) && value.length === 0);
  function choiceText(part: string | number | boolean) {
    const label = choices?.find((option) =>
      Object.is(option.value, part),
    )?.label;
    if (typeof label === "string" || typeof label === "number")
      return String(label);
    return choices ? String(part) : format(part);
  }
  const text = empty
    ? emptyText
    : Array.isArray(value)
      ? value.map(choiceText).join(", ")
      : value === null
        ? ""
        : choiceText(value);
  const label = attrs["aria-label"],
    labelledBy = attrs["aria-labelledby"] ?? (label ? undefined : form.labelId);
  const describedBy = mergeDescription(
    attrs["aria-describedby"],
    form.descriptionId,
  );
  if (readPretty ?? form.readPretty)
    return (
      <div
        id={id}
        className={fieldReadClass((attrs as { size?: unknown }).size, form.size, attrs.className)}
        style={attrs.style}
        aria-label={label}
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
      >
        {renderRead ? renderRead(value, text) : text}
      </div>
    );
  function clear() {
    const next =
      typeof emptyValue === "function"
        ? emptyValue()
        : emptyValue === undefined
          ? clearFallback
          : emptyValue;
    return Array.isArray(next) ? ([...next] as V) : next;
  }
  function commit(next: V, event: Event) {
    publish(next, event);
    form.notify?.("change");
  }
  const resolvedEditMode = options.editMode ?? form.editMode ?? "popup";
  return (
    <div className={[hostClass, hostClass && `${hostClass}--${resolvedEditMode}`, "mp-field-presentation-host", attrs.className].filter(Boolean).join(" ")} style={attrs.style}>
      <FieldEditor<V>
        editorRef={editorRef}
        id={id}
        text={text}
        value={value}
        blocked={blocked}
        options={{
          ...options,
          editMode: options.editMode ?? form.editMode,
          "aria-label": label,
          "aria-labelledby": labelledBy,
          "aria-describedby": describedBy,
        }}
        clear={clearable ? clear : undefined}
        resetControlOnClose={resetControlOnClose}
        guardControlEvents={resetControlOnClose}
        publishShortcut={commit}
        publish={(next, event) => commit(next, event.nativeEvent)}
        renderField={(draft, update, pending, _confirm, _error, _select, _actions, readDraft, canInteract) => (
          <FormFieldContext.Provider
            value={{
              ...form,
              register: undefined,
              registerEmptyValues: undefined,
              notify: undefined,
              status: undefined,
              feedbackStatus: undefined,
              editMode: "direct",
              readPretty: false,
            }}
          >
            {renderControl(draft, update, pending, readDraft, canInteract)}
          </FormFieldContext.Provider>
        )}
      />
    </div>
  );
}
