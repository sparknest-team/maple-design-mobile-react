"use client";
import { IconQuestionCircle } from "@maple-design/icons-react/icon-question-circle";
import { formProps, formItemProps } from "./props";
import { observeValidation } from "./observe-validation";
import { miscDefaults } from "../locale/defaults/misc";
import { useI18n } from "../locale/runtime";
import { useNativeLabel } from "./use-native-label";
import { focusExplicitSlider } from "./focus-explicit-label";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { popupClassName, type PopupClassValue } from "../trigger/class-value";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { createElement, createContext, forwardRef, useReducer, useImperativeHandle, useInsertionEffect, useRef, useCallback, useContext, useId, useMemo, useState,
  type CSSProperties, type FormHTMLAttributes, type HTMLAttributes, type ReactNode } from "react";
import { offsetPixels } from "../utils/offset-pixels";
import { scrollField } from "./scroll";
import { FieldDetails } from "../form-details/FormDetails";
import { Tooltip } from "../tooltip";
import { Col } from "../col";
import { Row, type RowProps } from "../row";
import { justify, useContentHeight, useLabelMeasurement, useLabelWidths, type FormLayoutProps } from "./layout";
export type { FormLabelAlign, FormContentAlign, FormLayoutProps, FormColProps, FormLabelFlex } from "./layout";
import { useNestedFeedback } from "./nested-feedback";
import { fieldValue, matchesFieldSnapshot, snapshotField, withFieldValue } from "./field-path";
import { hasValidateTrigger, type FormValidateTrigger } from "./validate-trigger";
export type { FormValidateTrigger } from "./validate-trigger";
import { useValidation } from "./use-validation";
import { useFormItem } from "./use-form-item";
import { FormLayoutContext, FormFieldContext, type FormFieldSettings, type FormLayout, type OpenEditor } from "./context";
import type { SemanticStatus } from "../utils/constants";

import { validateItem, type FormRule, type FormRules, type FormValidatedError } from "./rules";
export type { FormRule, FormRules, FormValidatedError, FormRuleContext } from "./rules";
export type FormValidateErrors<E extends Pick<FormValidatedError, "field" | "message"> = FormValidatedError> = Record<string, E> | undefined;
export type FormItemAsteriskPosition = "start" | "end";
export type FormItemValidateStatus = "success" | "warning" | "danger" | "validating";
export function mapValidateStatusToSemanticStatus(
  validateStatus?: FormItemValidateStatus | "",
  options?: { explicit?: boolean },
): SemanticStatus | undefined {
  if (validateStatus === "danger") return "danger";
  if (validateStatus === "warning") return "warning";
  if (validateStatus === "success") return options?.explicit === false ? undefined : "success";
  return undefined;
}
export type FormSubmitError = FormValidatedError | FormEditingError;
type Callback = (errors: FormValidateErrors) => void;
type SubmitEvent = Parameters<NonNullable<FormHTMLAttributes<HTMLFormElement>["onSubmit"]>>[0];
export interface FormEditingError { field: "editing"; message: string }
interface SubmitResult { values: Record<string, unknown>; errors: FormValidateErrors }
export interface FormFieldData {
  value?: unknown;
  status?: "success" | "warning" | "danger" | "validating" | "";
  message?: string;
}
export interface FormInstance extends HTMLFormElement {
  validate(callback?: Callback): Promise<FormValidateErrors>;
  validateField(field: string | string[], callback?: Callback): Promise<FormValidateErrors>;
  scrollToField(field: string): void;
  resetFields(field?: string | string[]): void;
  setFields(data: Record<string, FormFieldData>): void;
  clearValidate(field?: string | string[]): void;
}
export interface FormItemInstance extends HTMLDivElement {
  validate(): Promise<FormValidatedError | undefined>;
  clearValidate(): void;
  resetValidation(): void;
  resetField(): void;
  reset(): void;
}
export interface FormFieldController {
  readonly field: string;
  validate(): Promise<FormValidatedError | undefined>;
  clearValidate(): void;
  resetField(): void;
  setField?(data: FormFieldData): void;
  getElement?(): HTMLElement | null | undefined;
}
const builtInField = Symbol("form-item");
function validationBaseline(model: Record<string, unknown> | undefined) {
  return { model, snapshot: snapshotField(model) };
}
type ValidationBaseline = ReturnType<typeof validationBaseline>;
function matchesBaseline(baseline: ValidationBaseline, model: Record<string, unknown> | undefined) {
  return baseline.model === model && matchesFieldSnapshot(baseline.snapshot, model);
}

interface RegisteredField {
  [builtInField]: true;
  getElement(): HTMLDivElement | null;
  field: string;
  validate(baseline?: ValidationBaseline): Promise<FormValidatedError | undefined>;
  validateOnEvent(): Promise<void>;
  validateDraft(value: unknown, signal: AbortSignal, allowInvalid?: boolean): Promise<boolean>;
  reconcileValidation(): void;
  baseline(): unknown;
  setFeedback(data: FormFieldData): void;
  clearValidate(): void;
}
type FieldEntry = RegisteredField | FormFieldController;
type LabelKey = number | symbol;
export interface FormProvider extends Pick<FormProps, "id" | "disabled" | "size" | "rules" | "model"> {
  readonly?: boolean;
  layout: FormLayout;
  itemDivider: boolean;
  layoutOptions: FormLayoutProps & {layout: FormLayout; autoLabelWidth?: boolean; maxLabelWidth: number};
  registerField(field: FormFieldController): () => void;
  invalidateSubmitInputs(): void;
  setLabelWidth(width: number, key?: LabelKey): void;
  removeLabelWidth(key?: LabelKey): void;
}
const FormProviderContext = createContext<FormProvider | undefined>(undefined);
function useForm() {
  return {form: useContext(FormProviderContext)};
}
const ValidationContext = createContext<FormLayoutProps & ReturnType<typeof useLabelWidths> & {
  id?: string;
  itemDivider?: boolean;
  autoLabelWidth?: boolean;
  model?: Record<string, unknown>;
  readModel(): Record<string, unknown> | undefined;
  getOwnerDocument(): Document | undefined;
  rules?: FormRules;
  resetItem(item: RegisteredField): void;
  register(item: RegisteredField): () => void;
} | null>(null);

export type { FormLayout } from "./context";
export interface FormProps extends Omit<FormHTMLAttributes<HTMLFormElement>, "size" | "onSubmit">, FormFieldSettings, FormLayoutProps {
  model?: Record<string, unknown>;
  itemDivider?: boolean;
  autoLabelWidth?: boolean;
  onModelChange?: (model: Record<string, unknown>) => void;
  scrollToError?: "start" | "end";
  scrollToErrorOffsetY?: string | number;
  rules?: FormRules;
  onSubmit?: (result: SubmitResult, event: SubmitEvent) => void;
  onSubmitSuccess?: (values: Record<string, unknown>, event: SubmitEvent) => void;
  onSubmitFailed?: (result: {values: Record<string, unknown>; errors: Record<string, FormSubmitError>}, event: SubmitEvent) => void;
  layout?: FormLayout;
}
export interface FormItemProps extends Omit<HTMLAttributes<HTMLDivElement>, "size">, FormFieldSettings, FormLayoutProps {
  layout?: FormLayout;
  field?: string;
  rules?: FormRule | FormRule[];
  rowProps?: RowProps;
  rowClass?: PopupClassValue;
  contentClass?: PopupClassValue;
  labelComponent?: string;
  feedback?: boolean;
  contentFlex?: boolean;
  hideAsterisk?: boolean;
  asteriskPosition?: FormItemAsteriskPosition;
  label?: ReactNode;
  htmlFor?: string;
  help?: ReactNode;
  extra?: ReactNode;
  noStyle?: boolean;
  hideLabel?: boolean;
  required?: boolean;
  tooltip?: string;
  showColon?: boolean;
  validateTrigger?: FormValidateTrigger | readonly FormValidateTrigger[];
  onValidate?: (valid: boolean) => void;
  validateStatus?: FormItemValidateStatus;
}
const REQUIRED_SYMBOL_PATH =
  "M583.338667 17.066667c18.773333 0 34.133333 15.36 34.133333 34.133333v349.013333l313.344-101.888a34.133333 34.133333 0 0 1 43.008 22.016l42.154667 129.706667a34.133333 34.133333 0 0 1-21.845334 43.178667l-315.733333 102.4 208.896 287.744a34.133333 34.133333 0 0 1-7.509333 47.786666l-110.421334 80.213334a34.133333 34.133333 0 0 1-47.786666-7.509334L505.685333 706.218667 288.426667 1005.226667a34.133333 34.133333 0 0 1-47.786667 7.509333l-110.421333-80.213333a34.133333 34.133333 0 0 1-7.509334-47.786667l214.186667-295.253333L29.013333 489.813333a34.133333 34.133333 0 0 1-22.016-43.008l42.154667-129.877333a34.133333 34.133333 0 0 1 43.008-22.016l320.512 104.106667L412.672 51.2c0-18.773333 15.36-34.133333 34.133333-34.133333h136.533334z";

function renderRequiredSymbol() {
  return (
    <strong className="mp-form-item__label-required-symbol" aria-hidden="true">
      <svg fill="currentColor" viewBox="0 0 1024 1024" width="1em" height="1em">
        <path d={REQUIRED_SYMBOL_PATH} />
      </svg>
    </strong>
  );
}

const ItemRoot = forwardRef<FormItemInstance, FormItemProps>(function FormItem({
  layout, disabled, readOnly, size, editMode, readPretty, emptyValues, emptyText, field, label, htmlFor, labelComponent = "label", feedback: showFeedback,
  labelAlign, contentAlign, labelColProps, wrapperColProps, labelColStyle, wrapperColStyle, labelColFlex,
  rowClass, rowProps, contentClass, contentFlex = true, hideAsterisk, asteriskPosition = "start",
  help: explicitHelp, rules, extra, noStyle, hideLabel, required, tooltip, showColon, onValidate, validateStatus, validateTrigger = "change", children, className, ...attrs
}, ref) {
  const parent = useContext(FormFieldContext);
  const form = useContext(ValidationContext);
  const wrapper = useRef<HTMLDivElement>(null);
  const validateListener = useRef(onValidate);
  useLayoutEffect(() => { validateListener.current = onValidate; }, [onValidate]);
  const baselines = useRef(new Map<string, unknown>());
  const [feedback, setFeedback] = useState<FormFieldData & { explicit?: boolean }>();
  const [pendingValidation, setPendingValidation] = useState<symbol>();
  const [error, setError] = useState<FormValidatedError>();
  const nextRules = rules ?? (field ? form?.rules?.[field] : undefined);
  const [ruleState, setRuleState] = useState(() => ({source: nextRules, snapshot: snapshotField(nextRules)}));
  const {source} = ruleState;
  const equivalentRules = Array.isArray(source) && Array.isArray(nextRules) &&
    source.length === nextRules.length && source.every((rule, index) => rule === nextRules[index]);
  if ((source !== nextRules && !equivalentRules) || !matchesFieldSnapshot(ruleState.snapshot, nextRules)) {
    setRuleState({source: nextRules, snapshot: snapshotField(nextRules)});
  }
  const registerField = form?.register;
  const model = form?.model;
  const readModel = form?.readModel;
  const textLabel = typeof label === "string" ? label : "";
  const empties = emptyValues ?? parent.emptyValues;
  const requiredMessage = useI18n(miscDefaults).t("form.required", "#{field}不能为空");
  const fieldEmptyValues = useRef(new Set<() => readonly unknown[] | undefined>());
  const registerEmptyValues = useCallback((read: () => readonly unknown[] | undefined) => {
    fieldEmptyValues.current.add(read);
    return () => { fieldEmptyValues.current.delete(read); };
  }, []);

  const editors = useRef(new Set<OpenEditor>());
  const registerParentEditor = parent.registerOpenEditor;
  const registerItemEditor = useCallback((editor: OpenEditor) => {
    editors.current.add(editor);
    const unregister = registerParentEditor?.(editor);
    return () => {
      editors.current.delete(editor);
      unregister?.();
    };
  }, [registerParentEditor]);
  const restoreItem = useRef(form?.resetItem);
  useLayoutEffect(() => { restoreItem.current = form?.resetItem; }, [form?.resetItem]);
  const registered = useRef<RegisteredField | undefined>(undefined);
  const staleValidation = useRef<symbol | undefined>(undefined);
  const queued = useRef<{field?: string; trigger: FormValidateTrigger}[]>([]);
  const [, scheduleValidation] = useReducer((version: number) => version + 1, 0);
  const notify = useCallback((trigger: FormValidateTrigger) => {
    if (!hasValidateTrigger(validateTrigger, trigger)) return;
    queued.current.push({field, trigger});
    scheduleValidation();
  }, [field, validateTrigger]);
  useInsertionEffect(() => {
    if (field && model && !baselines.current.has(field)) {
      baselines.current.set(field, snapshotField(fieldValue(model, field)));
    }
  }, [field, model]);
  // Activity disconnects layout effects while keeping this field available to Form commands.
  useInsertionEffect(() => {
    const {source} = ruleState;
    let run = 0;
    const readFieldModel = () => field ? readModel?.() : undefined;
    let pendingRun: { id: symbol; baseline: ValidationBaseline } | undefined;
    const check = async (candidate?: {value: unknown}, signal?: AbortSignal, baseline = validationBaseline(readFieldModel())) => {
      const version = ++run;
      const hasRules = required || (Array.isArray(source) ? source.length > 0 : !!source);
      const pending = Symbol();
      const currentModel = baseline.model;
      if (hasRules) {
        pendingRun = { id: pending, baseline };
        setPendingValidation(pending);
      }
      const discardPending = () => setPendingValidation(previous => previous === pending ? undefined : previous);
      signal?.addEventListener("abort", discardPending, { once: true });
      try {
        const error = await validateItem({model: currentModel, field: field ?? "", label: textLabel, rules: source, required, requiredMessage, emptyValues: Array.from(fieldEmptyValues.current).at(-1)?.() ?? empties, candidate});
        const current = run === version && !signal?.aborted && matchesBaseline(baseline, readFieldModel());
        if (current) {
          setFeedback(hasRules && !error ? { status: "success", explicit: false } : undefined);
          setError(error);
        }
        return { current, error };
      } finally {
        signal?.removeEventListener("abort", discardPending);
        if (hasRules) {
          discardPending();
          if (pendingRun?.id === pending) pendingRun = undefined;
        }
      }
    };
    const item: RegisteredField = {
      [builtInField]: true,
      getElement: () => wrapper.current,
      field: field ?? "",
      async validate(baseline) {
        const result = await check(undefined, undefined, baseline);
        if (result.current) validateListener.current?.(!result.error);
        return result.error;
      },
      async validateOnEvent() { await check(); },
      async validateDraft(value, signal, allowInvalid) {
        const result = await check({value}, signal);
        return result.current && (allowInvalid === true || !result.error);
      },
      reconcileValidation() {
        const previous = pendingRun;
        if (previous && !matchesBaseline(previous.baseline, readFieldModel())) {
          run++;
          pendingRun = undefined;
          setPendingValidation(current => current === previous.id ? undefined : current);
        }
      },
      baseline() { return field ? snapshotField(baselines.current.get(field)) : undefined; },
      setFeedback(data) {
        run++;
        queued.current = [];
        setPendingValidation(undefined);
        if ("message" in data || "status" in data) {
          setError(undefined);
          const nextStatus = data.status === "" ? "" : (data.status ?? (data.message ? "danger" : ""));
          setFeedback({
            message: data.message,
            status: nextStatus,
            explicit: Boolean(data.status),
          });
        }
      },
      clearValidate() { run++; queued.current = []; setPendingValidation(undefined); setFeedback(undefined); setError(undefined); },
    };
    registered.current = item;
    const unregister = field ? registerField?.(item) : undefined;
    return () => {
      run++;
      registered.current = undefined;
      unregister?.();
      if (pendingRun) staleValidation.current = pendingRun.id;
    };
  }, [registerField, field, readModel, ruleState, required, textLabel, requiredMessage, empties]);
  const [feedbackField, setFeedbackField] = useState(field);
  if (feedbackField !== field) {
    setFeedbackField(field);
    setPendingValidation(undefined);
    setFeedback(undefined);
    setError(undefined);
  }
  useLayoutEffect(() => {
    const stale = staleValidation.current;
    if (stale) {
      staleValidation.current = undefined;
      setPendingValidation(previous => previous === stale ? undefined : previous);
    }
  }, [registerField, field, readModel, ruleState, required, textLabel, pendingValidation, requiredMessage, empties]);
  // A committed render can reuse the model reference after editing a nested value.
  useLayoutEffect(() => { registered.current?.reconcileValidation(); });
  // Event handlers can update the controlled model in the same React batch.
  useLayoutEffect(() => {
    const events = queued.current.splice(0);
    for (const event of events) {
      if (event.field === field && hasValidateTrigger(validateTrigger, event.trigger)) {
        observeValidation(registered.current?.validateOnEvent(), wrapper.current?.ownerDocument ?? form?.getOwnerDocument());
      }
    }
  });
  useImperativeHandle(ref, () => {
    const clearValidate = () => registered.current?.clearValidate();
    const resetField = () => {
      const item = registered.current;
      for (const editor of editors.current) editor.reset();
      if (restoreItem.current && item?.field) restoreItem.current(item);
      else clearValidate();
    };
    return Object.assign(wrapper.current!, {
      validate: async () => registered.current?.validate(),
      clearValidate, resetValidation: clearValidate, resetField, reset: resetField,
    });
  }, []);
  const validateDraft = useCallback(async (value: unknown, signal: AbortSignal, allowInvalid?: boolean) =>
    (await registered.current?.validateDraft(value, signal, allowInvalid)) ?? false, []);
  const clearDraftError = useCallback(() => registered.current?.clearValidate(), []);
  const hasDraftRule = !!field && !!form && (required || !!source);
  const ownMessage = pendingValidation ? undefined : feedback?.message || error?.message;
  const ownStatus = pendingValidation ? "validating" : (feedback?.status || undefined) ?? (error ? "danger" : undefined);
  const isReadPretty = readPretty ?? parent.readPretty;
  const wasReadPretty = useRef(isReadPretty);
  useLayoutEffect(() => {
    if (wasReadPretty.current !== isReadPretty) registered.current?.clearValidate();
    wasReadPretty.current = isReadPretty;
  }, [isReadPretty]);
  const nested = useNestedFeedback(field, validateStatus ?? ownStatus, ownMessage, !!noStyle && !isReadPretty, parent.reportFeedback);
  const status = validateStatus ?? ownStatus;
  const isExplicitStatus = validateStatus !== undefined || Boolean(!pendingValidation && feedback?.explicit);
  const message = [...new Set(nested.entries.map(entry => entry.message))].join("；");
  const hasError = (status === "danger" || nested.entries.length > 0) && !!message;
  const visibleError = hasError && !isReadPretty;
  const help = visibleError ? message : hasError ? undefined : explicitHelp;
  const uid = useId();
  const [controls, setControls] = useState<string[]>([]);
  const register = useCallback((id: string) => {
    setControls(ids => [...ids, id]);
    return () => setControls(ids => {
      const index = ids.indexOf(id);
      return ids.filter((_, position) => position !== index);
    });
  }, []);
  const hasLabel = !noStyle && !hideLabel && label != null;
  const labelId = hasLabel ? uid + "-label" : undefined;
  const descriptionId = !noStyle && help != null ? uid + "-help" : undefined;
  const descriptionText = typeof help === "string" || typeof help === "number" ? String(help) : undefined;
  const resolvedLayout = layout ?? parent.layout ?? "vertical";
  const horizontal = resolvedLayout === "horizontal";
  const align = contentAlign ?? form?.contentAlign ?? "start";
  const labelFlex = labelColFlex ?? form?.labelColFlex;
  const fixed = horizontal && (labelFlex !== undefined || !!form?.autoLabelWidth);
  const measure = hasLabel && horizontal && !!form?.autoLabelWidth && labelFlex === undefined;
  const {labelRef, tooltipRef} = useLabelMeasurement(measure, !!tooltip, form?.reportWidth, labelComponent);
  const labelGrid = labelColProps ?? form?.labelColProps ?? {span:5};
  const wrapperGrid = wrapperColProps ?? form?.wrapperColProps ?? {span:19};
  const {contentRef, height} = useContentHeight(hasLabel && resolvedLayout !== "vertical");
  const labelStyle = {"--mp-form-item-content-height": height, justifyContent: horizontal ? justify[labelAlign ?? form?.labelAlign ?? "end"] : undefined,
    ...(labelColStyle ?? form?.labelColStyle), ...labelGrid.style};
  const contentStyle = {"--mp-form-content-align": align, "--mp-form-content-justify": justify[align],
    textAlign: align, justifyContent: contentFlex ? justify[align] : undefined} as CSSProperties;
  const fieldId = field && form?.id ? (form?.id ? form.id + "-" : "") + field.replace(/[[.]/g, "_").replace(/\]/g, "") : undefined;
  const unique = [...new Set(controls)];
  const native = useNativeLabel(contentRef, labelComponent === "label" && !isReadPretty && htmlFor === undefined ? labelId : undefined, children, controls);
  const multipleFields = native.group || unique.length > 1;
  const single = multipleFields ? undefined : native.target ?? unique[0];
  const grouped = !!labelId && (multipleFields || labelComponent !== "label") && !htmlFor;
  const fieldLabelId = multipleFields && !htmlFor ? undefined : labelId;
  const resolvedStatus = status === undefined
    ? parent.status
    : mapValidateStatusToSemanticStatus(status, { explicit: isExplicitStatus });
  const state = useMemo(() => ({
    disabled: disabled ?? parent.disabled, readOnly: readOnly ?? parent.readOnly,
    size: size ?? parent.size, status: resolvedStatus, editMode: editMode ?? parent.editMode, readPretty: readPretty ?? parent.readPretty,
    emptyValues: empties, registerEmptyValues, emptyText: emptyText ?? parent.emptyText, layout: resolvedLayout,
    hasOuterLabel: noStyle ? parent.hasOuterLabel : hasLabel,
    labelId: noStyle ? parent.labelId : fieldLabelId, labelTarget: noStyle ? parent.labelTarget : htmlFor, descriptionId: noStyle ? parent.descriptionId : descriptionId,
    descriptionText: noStyle ? parent.descriptionText : descriptionText,
    feedbackStatus: showFeedback && status ? status : undefined,
    field, reportFeedback: nested.report, validationMessage: status === "danger" ? message : undefined, validateDraft: hasDraftRule ? validateDraft : undefined, clearDraftError,
    registerOpenEditor: registerItemEditor, notify, register: noStyle ? parent.register : register,
  }), [parent, registerItemEditor, noStyle, disabled, readOnly, size, resolvedStatus, editMode, readPretty, empties, registerEmptyValues, emptyText, resolvedLayout, hasLabel, fieldLabelId, htmlFor, descriptionId, descriptionText, status, showFeedback, register, notify, field, nested.report, message, hasDraftRule, validateDraft, clearDraftError]);
  const showRequiredSymbol = !hideAsterisk && !!required && !isReadPretty;
  return <FormFieldContext.Provider value={state}>
    <Row gutter={0} wrap={!fixed} div={!horizontal || !hasLabel} {...rowProps} {...attrs} ref={wrapper} data-field={field}
      className={["mp-form-item", "mp--box", "mp-form-item--" + resolvedLayout, noStyle && "mp-form-item--no-style", hasLabel && "mp-form-item--with-label", !noStyle && form?.itemDivider && "mp-form-item--divided", rowProps?.className, popupClassName(rowClass), className].filter(Boolean).join(" ")}>
      {hasLabel && <Col {...labelGrid} style={labelStyle}
        flex={fixed ? labelFlex ?? (form?.maxWidth ? form.maxWidth + "px" : "none") : labelGrid.flex}
        className={["mp-form-item__label-col", fixed && "mp-form-item__label-col--flex", measure && "mp-form-item__label-col--auto", labelGrid.className].filter(Boolean).join(" ")}>
        {createElement(labelComponent, { onClick: focusExplicitSlider, ref: labelRef, id: labelId,
          htmlFor: isReadPretty ? undefined : htmlFor ?? (labelComponent === "label" ? single : undefined),
          className: "mp-form-item__label",
        }, <>{showRequiredSymbol && asteriskPosition === "start" && renderRequiredSymbol()}{label}
        {showRequiredSymbol && asteriskPosition === "end" && renderRequiredSymbol()}{showColon && ":"}</>)}
        {tooltip && <Tooltip content={tooltip} trigger={["hover","focus","click"]}>
          <button ref={tooltipRef} type="button" className="mp-form-item__label-tooltip" aria-label={tooltip} onClick={event => event.stopPropagation()}>
            <IconQuestionCircle />
          </button>
        </Tooltip>}
      </Col>}
      <Col {...(!hasLabel ? {} : wrapperGrid)} flex={!hasLabel || fixed ? "auto" : wrapperGrid.flex}
        id={fieldId ?? wrapperGrid.id} style={{...(wrapperColStyle ?? form?.wrapperColStyle), ...wrapperGrid.style}}
        className={["mp-form-item__wrapper", wrapperGrid.className].filter(Boolean).join(" ")}>
        <div ref={contentRef} style={contentStyle} className={["mp-form-item__content", contentFlex && "mp-form-item__content--flex", popupClassName(contentClass)].filter(Boolean).join(" ")} role={grouped ? "group" : undefined}
        aria-labelledby={grouped ? labelId : undefined}>{children}</div>
        {!noStyle && <FieldDetails data-form-item-feedback="" errorId={visibleError ? descriptionId : undefined} errorMessage={visibleError ? message : undefined} extraMessage={extra} />}
        {!noStyle && !visibleError && help != null && <div id={descriptionId} className="mp-form-item__help">{help}</div>}
      </Col>
    </Row>
  </FormFieldContext.Provider>;
});

const FormRoot = forwardRef<FormInstance, FormProps>(function Form({
  layout = "vertical", disabled, readOnly, size, editMode, readPretty, emptyValues, emptyText,
  labelAlign, contentAlign, labelColProps, wrapperColProps, labelColStyle, wrapperColStyle, labelColFlex,
  id, autoLabelWidth, itemDivider, className, children, model, scrollToError, scrollToErrorOffsetY, onModelChange, rules, onReset, onSubmit, onSubmitSuccess, onSubmitFailed, ...attrs
}, ref) {
  const editingMessage = useI18n(miscDefaults).t("form.editing", "请先完成当前字段编辑");
  const submitCallbacks = useRef({ onSubmit, onSubmitSuccess, onSubmitFailed });
  useInsertionEffect(() => {
    submitCallbacks.current = { onSubmit, onSubmitSuccess, onSubmitFailed };
  }, [onSubmit, onSubmitSuccess, onSubmitFailed]);
  const currentModel = useRef(model);
  const [, reconcileModel] = useReducer((revision: number) => revision + 1, 0);
  const readModel = useCallback(() => currentModel.current, []);
  const publishModel = useCallback((next: Record<string, unknown>) => {
    if (!onModelChange) return;
    currentModel.current = next;
    // Reconcile with the controlled value even when the owner declines this proposal.
    reconcileModel();
    onModelChange(next);
  }, [onModelChange]);
  const element = useRef<HTMLFormElement>(null);
  const getOwnerDocument = useCallback(() => element.current?.ownerDocument, []);
  const editors = useRef(new Set<OpenEditor>());
  const editorRevision = useRef(0);
  const registerOpenEditor = useCallback((editor: OpenEditor) => {
    editorRevision.current++;
    editors.current.add(editor);
    return () => { editors.current.delete(editor); };
  }, []);
  const fields = useRef(new Set<FieldEntry>());
  const epoch = useRef(0);
  const pendingSubmit = useRef<number | undefined>(undefined);
  const registerField = useCallback((item: FieldEntry) => {
    if (!item.field || fields.current.has(item)) return () => {};
    epoch.current++;
    fields.current.add(item);
    return () => { if (fields.current.delete(item)) epoch.current++; };
  }, []);
  const invalidate = useCallback(() => { epoch.current++; }, []);
  useInsertionEffect(() => {
    if (currentModel.current !== model) invalidate();
    currentModel.current = model;
  });
  useLayoutEffect(() => { invalidate(); return invalidate; }, [rules, invalidate]);
  const invalidateSubmitInputs = useCallback(() => {
    if (pendingSubmit.current === epoch.current) invalidate();
  }, [invalidate]);
  const {maxWidth, reportWidth} = useLabelWidths();
  const setLabelWidth = useCallback((width: number, key?: LabelKey) => {
    if (key !== undefined && Number.isFinite(width) && width >= 0) reportWidth(key, width);
  }, [reportWidth]);
  const removeLabelWidth = useCallback((key?: LabelKey) => {
    if (key !== undefined) reportWidth(key);
  }, [reportWidth]);
  const provider = useMemo<FormProvider>(() => ({
    id, model, rules, disabled, readonly: readOnly, size, layout, itemDivider: !!itemDivider,
    layoutOptions: {layout, autoLabelWidth, maxLabelWidth: maxWidth, labelAlign, contentAlign,
      labelColProps, wrapperColProps, labelColStyle, wrapperColStyle, labelColFlex},
    registerField, invalidateSubmitInputs, setLabelWidth, removeLabelWidth,
  }), [id, model, rules, disabled, readOnly, size, layout, itemDivider, autoLabelWidth, maxWidth,
    labelAlign, contentAlign, labelColProps, wrapperColProps, labelColStyle, wrapperColStyle, labelColFlex,
    registerField, invalidateSubmitInputs, setLabelWidth, removeLabelWidth]);
  const resetItem = useCallback((item: RegisteredField) => {
    invalidate();
    item.clearValidate();
    const current = currentModel.current;
    if (current) publishModel(withFieldValue(current, item.field, item.baseline()));
  }, [invalidate, publishModel]);
  const validation = useMemo(() => ({model, readModel, getOwnerDocument, rules, resetItem, register: registerField, id, autoLabelWidth, itemDivider,
    maxWidth, reportWidth, labelAlign, contentAlign, labelColProps, wrapperColProps, labelColStyle, wrapperColStyle, labelColFlex}),
    [model, readModel, getOwnerDocument, rules, resetItem, registerField, id, autoLabelWidth, itemDivider, maxWidth, reportWidth, labelAlign, contentAlign, labelColProps, wrapperColProps, labelColStyle, wrapperColStyle, labelColFlex]);
  const matched = useCallback((names?: string | string[]) => {
    const selected = names === undefined ? undefined : new Set(Array.isArray(names) ? names : [names]);
    return Array.from(fields.current).filter(item => !selected || selected.has(item.field));
  }, []);
  const scrollRun = useRef(0);
  const cancelScroll = useRef<(() => void) | undefined>(undefined);
  const autoRun = useRef(0);
  useLayoutEffect(() => {
    autoRun.current++;
  }, [scrollToError]);
  useLayoutEffect(() => () => { cancelScroll.current?.(); }, []);
  const positionField = useCallback((item: FieldEntry, field: string, node: HTMLElement,
    offset: string | number | undefined, eligible: () => boolean) => {
    const form = element.current;
    let ticket = scrollRun.current;
    const active = () => element.current === form && ticket === scrollRun.current && eligible() &&
      fields.current.has(item) && item.field === field && node.isConnected;
    // A custom controller can issue a newer command while resolving its element.
    const current = () => active() && item.getElement?.() === node && active();
    if (!form || !current()) return;
    ticket = ++scrollRun.current;
    cancelScroll.current?.();
    const cancel = scrollField(node, offsetPixels(offset, node), current, form);
    if (ticket === scrollRun.current) cancelScroll.current = cancel;
    else cancel?.();
  }, []);
  const scrollToField = useCallback((field: string) => {
    const ticket = scrollRun.current;
    const item = matched(field)[0];
    const node = item?.getElement?.();
    if (node && ticket === scrollRun.current) positionField(item, field, node, scrollToErrorOffsetY, () => true);
  }, [matched, positionField, scrollToErrorOffsetY]);
  const validate = useCallback(async (
    names?: string | string[],
    callback?: Callback,
    submit?: (errors: FormValidateErrors, stillCurrent: () => boolean) => void,
  ) => {
    const version = ++epoch.current;
    const autoTicket = ++autoRun.current;
    const previousScroll = scrollRun.current;
    const items = matched(names);
    const baseline = validationBaseline(currentModel.current);
    const initialEditorRevision = editorRevision.current;
    const current = () => version === epoch.current &&
      (!submit || editorRevision.current === initialEditorRevision) && matchesBaseline(baseline, currentModel.current);
    if (submit) pendingSubmit.current = version;
    let results;
    try {
      results = await Promise.all(items.map(item => builtInField in item ? item.validate(baseline) : item.validate()));
    } finally {
      if (pendingSubmit.current === version) pendingSubmit.current = undefined;
    }
    const errors = Object.fromEntries(results.flatMap((error, index) => {
      if (!error) return [];
      const field = error.field || items[index].field;
      return [[field, {...error, field}]];
    })) as NonNullable<FormValidateErrors>;
    const result = Object.keys(errors).length ? errors : undefined;
    if (current()) {
      if (submit) submit(result, current);
      else callback?.(result);
    }
    const eligible = () => autoTicket === autoRun.current && current();
    if (result && scrollToError && eligible() && previousScroll === scrollRun.current) {
      const invalid = items.flatMap(item => {
        const field = item.field;
        if (!Object.hasOwn(result, field) || !fields.current.has(item)) return [];
        const node = item.getElement?.();
        return node?.isConnected ? [{item, field, node}] : [];
      });
      invalid.sort((a, b) => a.node.compareDocumentPosition(b.node) & 2 ? 1 : -1);
      const target = scrollToError === "start" ? invalid[0] : invalid.at(-1);
      if (target && previousScroll === scrollRun.current) {
        positionField(target.item, target.field, target.node, scrollToErrorOffsetY, eligible);
      }
    }
    return result;
  }, [matched, positionField, scrollToError, scrollToErrorOffsetY]);
  const resetFields = useCallback((names?: string | string[]) => {
    invalidate();
    const selected = names === undefined ? undefined : new Set(Array.isArray(names) ? names : [names]);
    for (const editor of editors.current) {
      if (!selected || (editor.field && selected.has(editor.field))) editor.reset();
    }
    const current = currentModel.current;
    let next = current;
    for (const item of matched(names)) {
      if (!(builtInField in item)) { item.resetField(); continue; }
      item.clearValidate();
      if (next) next = withFieldValue(next, item.field, item.baseline());
    }
    if (next && next !== current) publishModel(next);
  }, [invalidate, matched, publishModel]);
  const setFields = useCallback((data: Record<string, FormFieldData>) => {
    invalidate();
    const current = currentModel.current;
    let next = current;
    for (const item of matched(Object.keys(data))) {
      const patch = data[item.field];
      if (!(builtInField in item)) { item.setField?.(patch); continue; }
      item.setFeedback(patch);
      if (next && "value" in patch) next = withFieldValue(next, item.field, snapshotField(patch.value));
    }
    if (next && next !== current) publishModel(next);
  }, [invalidate, matched, publishModel]);
  useImperativeHandle(ref, () => Object.assign(element.current!, {
    scrollToField, resetFields, setFields,
    validate: (callback?: Callback) => validate(undefined, callback), validateField: (names: string | string[], callback?: Callback) => validate(names, callback),
    clearValidate(names?: string | string[]) { epoch.current++; matched(names).forEach(item => item.clearValidate()); },
  }), [validate, matched, resetFields, setFields, scrollToField]);
  const state = useMemo(() => ({ layout, disabled, readOnly, size, editMode, readPretty, emptyValues, emptyText, registerOpenEditor }),
    [layout, disabled, readOnly, size, editMode, readPretty, emptyValues, emptyText, registerOpenEditor]);
  return <FormProviderContext.Provider value={provider}><FormLayoutContext.Provider value={layout}><ValidationContext.Provider value={validation}><FormFieldContext.Provider value={state}><form {...attrs} id={id} ref={element}
    className={["mp-form", "mp-form-layout-" + layout, itemDivider && size && "mp-form--size-" + size, className].filter(Boolean).join(" ")}
    onReset={event => {
      // A separate form rendered through a React portal can bubble here.
      if (event.target !== event.currentTarget) return;
      event.preventDefault();
      resetFields();
      onReset?.(event);
    }}
    onSubmit={event => {
      if (event.target !== event.currentTarget) return;
      event.preventDefault();
      const values = readModel() ?? {};
      const openEditor = editors.current.values().next().value;
      if (openEditor) {
        invalidate();
        openEditor.focus();
        onSubmitFailed?.({values, errors: {editing: {field: "editing", message: editingMessage}}}, event);
        return;
      }
      observeValidation(validate(undefined, undefined, (errors, stillCurrent) => {
        const callbacks = submitCallbacks.current;
        if (errors) callbacks.onSubmitFailed?.({values, errors}, event);
        else callbacks.onSubmitSuccess?.(values, event);
        if (stillCurrent()) submitCallbacks.current.onSubmit?.({values, errors}, event);
      }), event.currentTarget.ownerDocument);
    }}>{children}</form></FormFieldContext.Provider></ValidationContext.Provider></FormLayoutContext.Provider></FormProviderContext.Provider>;
});

export const FormItem = Object.assign(withPropsDefaults<FormItemProps, FormItemInstance>(ItemRoot, formItemProps), {useFormItem});
export const Form = Object.assign(withPropsDefaults<FormProps, FormInstance>(FormRoot, formProps), { Item: FormItem, useForm, useFormItem, useValidation });
