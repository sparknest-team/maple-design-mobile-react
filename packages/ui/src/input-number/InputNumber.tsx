"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { inputNumberProps } from "./props";
import { useInputHandle, type InputHandle } from "../input/use-input-handle";
import { InputPendingFeedback } from "../input/InputEditor";
import { forwardRef, useRef, useState, type ReactNode, type Ref } from "react";
import { TextEditorContext } from "../_components/text-editor-events";
import { FieldEditor, type EditorOptions } from "../_components/FieldEditor";
import { fieldReadClass } from "../_components/field-edit-mode";
import { mergeDescription, useFieldEmptyValues, useFormField } from "../form/context";
import { useInputGroup } from "../input/context";
import { NumberField, type NumberFieldProps } from "./NumberField";
import type { NumberDraftHandle, NumberModel } from "./NumberEditor";


export type InputNumberHandle = InputHandle;
export interface InputNumberProps extends Omit<NumberFieldProps, "draftRef" | "sessionPending" | "descriptionOrigin" | "confirmDraft" | "readValue">,
  Pick<EditorOptions<NumberModel>, "editMode" | "open" | "defaultOpen" | "onOpenChange" | "popupContainer"> {
  onValueChange?: (value: NumberModel) => void;
  instanceRef?: Ref<InputNumberHandle>;
  readPretty?: boolean;
  emptyText?: string;
  renderRead?: (value: NumberModel, text: string) => ReactNode;
}
const InputNumberComponent = forwardRef<HTMLInputElement, InputNumberProps>(function InputNumber(options, ref: Ref<HTMLInputElement>) {
  const { instanceRef, inputAttrs: _removedInputAttrs, editMode, readPretty, emptyText, renderRead, open, defaultOpen, onOpenChange,
  popupContainer, defaultValue, onValueChange, onChange, value, ...props } = options as InputNumberProps & { inputAttrs?: unknown };
  const { settings, controlId } = useFormField(props.id);
  useFieldEmptyValues(settings, props.emptyValues);
  const [local,setLocal] = useState<NumberModel>(defaultValue);
  const localValue = useRef(local);
  useLayoutEffect(() => { localValue.current = local; }, [local, value]);
  const [previousValue, setPreviousValue] = useState(value);
  if (!Object.is(previousValue,value)) {
    setPreviousValue(value);
    if (value === undefined) setLocal(undefined);
  }
  const current = value === undefined ? local : value;
  const [origin, setOrigin] = useState<HTMLDivElement | null>(null);
  const draftHandle = useRef<NumberDraftHandle | null>(null);
  const { disabled, readOnly, size } = useInputGroup(props);
  const mode = editMode ?? settings.editMode ?? "direct";
  const pretty = readPretty ?? settings.readPretty;
  const { attach, editor } = useInputHandle(ref, instanceRef, mode, !pretty && !disabled && (mode === "direct" || !readOnly));
  const emptyValues = props.emptyValues ?? settings.emptyValues ?? [null, undefined];
  const empty = emptyValues.includes(current);
  const text = current == null ? "" : String(current);
  const describedBy = mergeDescription(props["aria-describedby"], settings.descriptionId);
  const label = props["aria-label"];
  const labelledBy = props["aria-labelledby"] ?? (label ? undefined : settings.labelId);
  const opts = { ...props, ref:attach, id:controlId, disabled, readOnly, emptyValues,
    "aria-describedby":describedBy, "aria-labelledby": labelledBy };
  function publish(next: NumberModel, event: Event) {
    if (value === undefined) {
      localValue.current = next;
      setLocal(next);
    }
    onValueChange?.(next);
    onChange?.(next,event);
  }
  if (pretty) return <div id={controlId}
    className={fieldReadClass(size, settings.size, props.className)} style={props.style}
    aria-label={label} aria-labelledby={labelledBy} aria-describedby={describedBy} aria-busy={props.loading || undefined}>
    {renderRead ? renderRead(current,text) : empty ? emptyText ?? settings.emptyText ?? "-" : text}
    {props.loading && <InputPendingFeedback/>}
  </div>;
  if (mode === "direct") return <NumberField {...opts} value={current}
    readValue={() => value === undefined ? localValue.current : value} onChange={publish}
    onFocus={event => { props.onFocus?.(event); settings.notify?.("focus"); }}
    onBlur={event => { props.onBlur?.(event); settings.notify?.("blur"); }}
    onInput={(number,display,event) => { props.onInput?.(number,display,event); settings.notify?.("input"); }}
    onCommit={(number,event) => { props.onCommit?.(number,event); settings.notify?.("change"); }}
    onClear={event => { props.onClear?.(event); settings.notify?.("clear"); }}/>;
  function commit(next: NumberModel,event: Event) {
    publish(next,event);
    props.onCommit?.(next,event);
    settings.notify?.("change");
  }
  return <div ref={setOrigin} className={["mp-input-number", `mp-input-number--${mode}`, "mp-field-presentation-host", props.className].filter(Boolean).join(" ")} style={props.style}>
    <FieldEditor<NumberModel> intent="input" editorRef={editor} id={controlId} options={{editMode:mode, size, open, defaultOpen, onOpenChange, popupContainer,
      placeholder:props.placeholder, beforeCommit:props.beforeCommit, "aria-label":label,
      "aria-labelledby":labelledBy, "aria-describedby":describedBy}}
      referenceLoading={props.loading} referenceFeedback={<InputPendingFeedback/>}
      value={current} text={empty ? emptyText ?? settings.emptyText : text} blocked={disabled || readOnly}
      clear={props.clearable ? () => {
        const empty = props.emptyValue;
        const next = typeof empty === "function" ? empty() : empty === undefined ? defaultValue : empty;
        draftHandle.current?.discard();
        return next;
      } : undefined}
      normalize={draft => draftHandle.current ? draftHandle.current.candidate() : draft}
      publish={(next,event) => commit(next,event.nativeEvent)} publishShortcut={commit}
      resetControlOnClose
      renderField={(draft, update, pending, confirm, _error, _select, _actions, readDraft, canInteract) => (
        <TextEditorContext.Provider value={{ input: attach, canEdit: () => canInteract(true) }}>
          <NumberField {...opts} className={undefined} style={undefined}
            descriptionOrigin={origin} aria-describedby={props["aria-describedby"]}
            value={draft} readValue={readDraft} draftRef={draftHandle} beforeCommit={undefined} sessionPending={pending}
            confirmDraft={confirm} onChange={update} onCommit={undefined} onStep={undefined} onInput={undefined} onClear={undefined}/>
        </TextEditorContext.Provider>
      )}/>
  </div>;
});

export const InputNumber = withPropsDefaults<InputNumberProps, HTMLInputElement>(
  InputNumberComponent, inputNumberProps,
);
