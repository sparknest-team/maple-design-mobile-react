"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { inputTagProps } from "./props";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useCallback, useContext, useId, useImperativeHandle, useMemo, useRef, useState, type ReactNode, type Ref } from "react";
import { cloneEditorValue } from "../_components/clone-editor-value";
import { TextEditorContext } from "../_components/text-editor-events";
import { FieldEditor, type EditorOptions, type FieldEditorHandle } from "../_components/FieldEditor";
import { fieldReadClass } from "../_components/field-edit-mode";
import { FormFieldContext, mergeDescription, useFieldEmptyValues } from "../form/context";
import { InputGroupContext, useInputGroup } from "../input/context";
import { TagField, type TagFieldProps } from "./TagField";
import { indexCandidates, selectedTags, tagItems, type InputTagData, type TagValue, type InputTagFieldNames, type InputTagItem,
  type InputTagOption, type InputTagValue } from "./SelectedTags";

export interface InputTagInstance {
  readonly inputRef: HTMLInputElement | undefined;
  focus(): void;
  blur(): void;
}
export interface InputTagProps extends Omit<TagFieldProps,"ref"|"inlineCandidates"|"localModel"|"onResolveOptions">, EditorOptions<InputTagValue> {
  ref?: Ref<InputTagInstance>;
  onValueChange?: (value: InputTagValue) => void;
  readPretty?: boolean;
  emptyText?: string;
  renderRead?: (scope: {value: InputTagValue; text: string}) => ReactNode;
}

function matchingLabels(items: readonly InputTagItem[], options: readonly InputTagOption[] | undefined, fieldNames: InputTagFieldNames | undefined) {
  const records = new Map<TagValue,InputTagData>();
  if (!options) return records;
  const indexed = indexCandidates(options,fieldNames?.value ?? "value",fieldNames?.label ?? "label");
  for (const item of items) {
    if (typeof item === "object") continue;
    const record = indexed.get(item);
    if (record) records.set(item,record);
  }
  return records;
}

const InputTagComponent = forwardRef<InputTagInstance, InputTagProps>(function InputTag({value,defaultValue,multiple=true,onValueChange,onChange,editMode,readPretty,renderRead,emptyText,
  open,defaultOpen,onOpenChange,popupContainer,beforeCommit,onSelect,...props}, ref) {
  const form = useContext(FormFieldContext);
  const inputGroup = useContext(InputGroupContext);
  useFieldEmptyValues(form, props.emptyValues);
  const group = useInputGroup(props);
  const mode = editMode ?? form.editMode ?? "direct";
  const pretty = readPretty ?? form.readPretty;
  const generatedId = useId(), id = props.id ?? generatedId;
  const input = useRef<HTMLInputElement>(null);
  const editor = useRef<FieldEditorHandle>(null);
  const [local,setLocal] = useState<InputTagValue>(()=>defaultValue === undefined ? multiple ? [] : null : defaultValue);
  const raw = value === undefined ? local : value;
  const register = form.register;
  useLayoutEffect(()=>{
    if (pretty || mode !== "direct") return register?.(id);
  },[pretty,mode,register,id]);
  useImperativeHandle(ref,()=>({
    get inputRef() {return input.current ?? undefined;},
    focus() {if (input.current) input.current.focus(); else editor.current?.requestOpen();},
    blur() {input.current?.blur();},
  }),[]);
  const [labels,setLabels] = useState(()=>new Map<TagValue,InputTagData>());
  const configuredEmpty = props.emptyValues ?? form.emptyValues;
  const items = useMemo(()=>(configuredEmpty ?? [null,undefined,""]).includes(raw) ? [] : tagItems(raw,multiple),
    [configuredEmpty,raw,multiple]);
  const options = Array.isArray(props.options) ? props.options : undefined;
  const matches = useMemo(() => matchingLabels(items,options,props.fieldNames),[items,options,props.fieldNames]);
  if ([...matches].some(([key,record])=>labels.get(key)!==record)) setLabels(new Map([...labels,...matches]));
  const rememberResolvedOptions = useCallback((resolved: readonly InputTagOption[]) => {
    const records = matchingLabels(items,resolved,props.fieldNames);
    setLabels(previous => [...records].some(([key,record]) => previous.get(key) !== record)
      ? new Map([...previous,...records]) : previous);
  }, [items,props.fieldNames]);
  const cachedOptions = new Map([...props.cachedOptions ?? [],...labels]);
  function publish(next:InputTagValue,event:Event) {
    if (value === undefined) setLocal(next);
    onValueChange?.(Array.isArray(next) ? next.slice() : next);
    onChange?.(next,event);
  }
  const common = {...props,...group,id,multiple,cachedOptions,emptyValues:configuredEmpty,
    onResolveOptions: rememberResolvedOptions,
    onSelect: ((key,option)=>{
      setLabels(previous=>new Map(previous).set(key,option.raw));
      onSelect?.(key,option);
    }) satisfies NonNullable<TagFieldProps["onSelect"]>,
  };
  if (!pretty && mode === "direct") return <TagField {...common} value={raw} localModel={value === undefined} ref={input} onChange={publish}/>;
  const text = selectedTags(items,{...common,options}).map(item=>item.label).join(", ");
  const description = mergeDescription(props["aria-describedby"],form.descriptionId);
  if (pretty) {
    const display = text || (emptyText ?? form.emptyText ?? "-");
    return <div id={id} className={fieldReadClass(group.size, form.size, props.className)} style={props.style}
      aria-label={props["aria-label"]} aria-labelledby={props["aria-labelledby"]} aria-describedby={description}
      aria-busy={props.loading || props["aria-busy"]}>{renderRead ? renderRead({value:raw,text:display}) : display}</div>;
  }
  const commit = (next:InputTagValue,event:Event)=>{publish(next,event);form.notify?.("change");};
  return <div className={["mp-input-tag", `mp-input-tag--${mode}`, "mp-field-presentation-host", props.className].filter(Boolean).join(" ")} style={props.style}><FieldEditor intent="input" editorRef={editor} id={id} value={raw} copyValue={cloneEditorValue} text={text} blocked={group.disabled || group.readOnly}
    options={{editMode:mode,open,defaultOpen,onOpenChange,popupContainer,beforeCommit,placeholder:props.placeholder,
      "aria-label":props["aria-label"],"aria-labelledby":props["aria-labelledby"],"aria-describedby":description}}
    publish={(next,event)=>commit(next,event.nativeEvent)} publishShortcut={commit}
    renderField={(draft,update,pending,_confirm,_error,_select,_actions,_readDraft,canInteract)=><FormFieldContext.Provider value={{descriptionId:form.descriptionId}}>
      <TextEditorContext.Provider value={{ input, canEdit: () => canInteract(true) }}>
        <TagField {...common} status={props.status ?? inputGroup?.status}
          ref={input} value={draft} localModel inlineCandidates canInteract={canInteract} disabled={pending || group.disabled} onChange={update}/>
      </TextEditorContext.Provider>
    </FormFieldContext.Provider>}/></div>;
});

export const InputTag = withPropsDefaults<InputTagProps, InputTagInstance>(
  InputTagComponent, inputTagProps,
);
