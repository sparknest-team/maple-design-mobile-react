"use client";
import type { FieldEditorHandle } from "../_components/FieldEditor";
import { orientationProp } from "../_utils/orientation-prop";
import { fieldEditModeProp } from "../_components/field-edit-mode";
import { popupContainerProp } from "../_utils/popup-container-prop";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { afterNativeFieldEvent, useNativeCheckedReset } from "../_utils/native-field-reset";
import { FormFieldContext, mergeDescription, useFieldEmptyValues, useFormErrorDescription } from "../form/context";
import { useChoiceOptions, type ChoiceOptions } from "./use-choice-options";
import { useRippleRef } from "../ripple";
import { positiveLength, positiveLengthProp } from "../utils/size-length";
import {
  componentSizes,
  semanticStatuses,
  type ComponentSize,
  type SemanticStatus,
} from "../utils/constants";
import {
  ChoicePresentation,
  splitPresentation,
  useChoiceModel,
  type ChoicePresentationProps,
} from "./ChoicePresentation";
import { bulkChoices, choiceLimit, toggleChoice } from "./choice-state";
import { type ChoiceFieldNames, type CheckboxOption } from "./choice-options";

export type CheckboxValue = string | number | boolean;
export const checkboxVariants = ["default", "capsule", "enclosed", "outline"] as const;
export type CheckboxVariant = (typeof checkboxVariants)[number];
type Model = boolean | CheckboxValue[] | null;
export interface CheckboxMethods {
  toggle(checked?: boolean): void;
  focus(options?: FocusOptions): void;
  blur(): void;
}
export type CheckboxInstance = CheckboxMethods;
export interface CheckboxGroupMethods {
  checkAll(): CheckboxValue[];
  inverseAll(): CheckboxValue[];
}
export type CheckboxGroupInstance = CheckboxGroupMethods;
interface ControlState {
  checked: boolean;
  disabled: boolean;
  indeterminate: boolean;
}
export interface CheckboxSlots {
  children?: ReactNode | ((state: { checked: boolean }) => ReactNode);
  renderCheckbox?: (state: ControlState) => ReactNode;
  checkedIcon?: ReactNode;
  uncheckedIcon?: ReactNode;
  indeterminateIcon?: ReactNode;
}
export interface CheckboxProps
  extends
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      | "checked"
      | "defaultChecked"
      | "value"
      | "defaultValue"
      | "children"
      | "onChange"
      | "size"
    >,
    CheckboxSlots,
    ChoicePresentationProps<Model> {
  checked?: Model;
  defaultChecked?: Model;
  value?: CheckboxValue;
  variant?: CheckboxVariant;
  size?: ComponentSize;
  status?: SemanticStatus;
  indeterminate?: boolean;
  error?: boolean;
  uninjectGroupContext?: boolean;
  iconSize?: number | string;
  checkedColor?: string;
  uncheckedColor?: string;
  ripple?: boolean;
  ariaLabel?: string;
  onValueChange?: (checked: Model) => void;
  onChange?: (checked: Model, event?: Event) => void;
}
export interface CheckboxGroupSlots {
  children?: ReactNode;
  renderLabel?: (state: {
    data: CheckboxOption;
    checked: boolean;
  }) => ReactNode;
  renderCheckbox?: CheckboxSlots["renderCheckbox"];
}
export interface CheckboxGroupProps
  extends
    Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue">,
    CheckboxGroupSlots,
    ChoicePresentationProps<CheckboxValue[] | null> {
  value?: CheckboxValue[] | null;
  defaultValue?: CheckboxValue[];
  max?: number;
  variant?: CheckboxVariant;
  size?: ComponentSize;
  status?: SemanticStatus;
  orientation?: "horizontal" | "vertical";
  block?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  error?: boolean;
  name?: string;
  ariaLabel?: string;
  options?: ChoiceOptions;
  fieldNames?: ChoiceFieldNames;
  onLoadError?: (error: unknown) => void;
  onValueChange?: (value: CheckboxValue[] | null) => void;
  onChange?: (value: CheckboxValue[] | null, event?: Event) => void;
}
const presentationProps = {
  readPretty: { type: Boolean, default: undefined },
  editMode: fieldEditModeProp,
  clearable: Boolean,
  emptyValues: Array,
  emptyValue: { default: undefined },
  emptyText: String,
  beforeCommit: Function,
  open: { type: Boolean, default: undefined },
  defaultOpen: Boolean,
  popupContainer: popupContainerProp,
} as const;
export const checkboxProps = {
  ...presentationProps,
  checked: { type: [Boolean, Array], default: undefined },
  defaultChecked: { type: [Boolean, Array], default: false },
  value: { type: [String, Number, Boolean], default: true },
  variant: {
    type: String,
    default: "default",
    validator: (value: unknown) => value === "default" || value === "capsule" || value === "enclosed" || value === "outline",
  },
  size: { type: String, validator: (value: ComponentSize) => componentSizes.includes(value) },
  status: { type: String, validator: (value: SemanticStatus) => semanticStatuses.includes(value) },
  indeterminate: Boolean,
  disabled: { type: Boolean, default: undefined },
  readOnly: { type: Boolean, default: undefined },
  error: { type: Boolean, default: undefined },
  uninjectGroupContext: Boolean,
  iconSize: positiveLengthProp,
  checkedColor: String,
  uncheckedColor: String,
  ripple: { type: Boolean, default: true },
  name: String,
  ariaLabel: String,
} as const;
export const checkboxGroupProps = {
  ...presentationProps,
  value: Array,
  defaultValue: { type: Array, default: () => [] },
  max: { type: Number, validator: (value: number) => Number.isInteger(value) && value >= 0 },
  options: [Array, Function],
  fieldNames: Object,
  variant: {
    type: String,
    default: "default",
    validator: (value: unknown) => value === "default" || value === "capsule" || value === "enclosed" || value === "outline",
  },
  size: { type: String, validator: (value: ComponentSize) => componentSizes.includes(value) },
  status: { type: String, validator: (value: SemanticStatus) => semanticStatuses.includes(value) },
  orientation: orientationProp,
  block: { type: Boolean, default: false },
  disabled: { type: Boolean, default: undefined },
  readOnly: { type: Boolean, default: undefined },
  error: { type: Boolean, default: undefined },
  name: String,
  ariaLabel: String,
} as const;
interface Entry {
  value: CheckboxValue;
  disabled: boolean;
  readonly: boolean;
  element: HTMLInputElement;
}
interface Group {
  value: CheckboxValue[];
  variant?: CheckboxVariant;
  size?: ComponentSize;
  status?: SemanticStatus;
  name?: string;
  disabled?: boolean;
  readOnly?: boolean;
  error?: boolean;
  max?: number;
  renderCheckbox?: CheckboxSlots["renderCheckbox"];
  register(read: () => Entry): () => void;
  toggle(value: CheckboxValue, checked?: boolean, event?: Event): void;
  resetForm(owner: HTMLFormElement, event: Event): CheckboxValue[];
  readResetRevision?: () => number;
}
const Context = createContext<Group | null>(null);
const base = "mp-checkbox";
const same = (left: CheckboxValue[], right: CheckboxValue[]) =>
  left.length === right.length &&
  left.every((item, i) => Object.is(item, right[i]));
const isChecked = (model: Model, value: CheckboxValue) =>
  Array.isArray(model) ? model.includes(value) : Boolean(model);
function useFieldId(
  id: string | undefined,
  register: ((id: string) => () => void) | undefined,
) {
  const generated = useId(),
    fieldId = id ?? generated;
  useLayoutEffect(() => register?.(fieldId), [register, fieldId]);
  return fieldId;
}
const Control = forwardRef<
  CheckboxInstance,
  Omit<CheckboxProps, "defaultChecked" | keyof ChoicePresentationProps<Model>> &
    Pick<CheckboxProps, "aria-label" | "aria-labelledby" | "aria-describedby"> &
    { readChecked?: () => Model; restoreChecked?: () => Model; readResetRevision?: () => number }
>(function Checkbox(
  {
    checked: controlled,
    readChecked,
    restoreChecked,
    readResetRevision,
    value = true,
    variant = "default",
    size,
    status,
    indeterminate = false,
    disabled,
    readOnly,
    error,
    uninjectGroupContext,
    iconSize,
    checkedColor,
    uncheckedColor,
    ripple = true,
    ariaLabel,
    renderCheckbox,
    checkedIcon,
    uncheckedIcon,
    indeterminateIcon,
    children,
    name,
    className,
    style,
    id,
    onChange,
    onClick,
    onKeyDown,
    onKeyUp,
    onFocus,
    onBlur,
    ...attrs
  },
  ref,
) {
  const outer = useContext(Context),
    group = uninjectGroupContext ? null : outer;
  const form = useContext(FormFieldContext);
  const { describe } = useFormErrorDescription();
  const description = mergeDescription(attrs["aria-describedby"]);
  const fieldId = useFieldId(id, group ? undefined : form.register);
  const model = group
    ? group.value
    : controlled === undefined
      ? false
      : controlled;
  const checked = isChecked(model, value);
  const held = useRef(false);
  const input = useNativeCheckedReset(attrs.form, checked, (owner, event) => {
    held.current = false;
    const read = restoreChecked ?? readChecked;
    const next = group ? group.resetForm(owner, event) : read ? read() : model;
    return isChecked(next, value);
  }, group?.readResetRevision ?? readResetRevision, indeterminate);
  const locked = Boolean(group ? group.disabled || disabled : disabled ?? form.disabled);
  const inactive =
    locked ||
    Boolean(group && !checked && group.value.length >= choiceLimit(group.max));
  const readonly = Boolean(group ? group.readOnly || readOnly : readOnly ?? form.readOnly),
    invalid = Boolean(group ? group.error || error : error ?? form.invalid);
  const resolvedVariant = group?.variant ?? variant;
  const resolvedSize = group?.size ?? size ?? form.size ?? "md";
  const resolvedStatus = status ?? group?.status ?? form.status;
  const isSegment = resolvedVariant === "capsule" || resolvedVariant === "enclosed";
  const isOutline = resolvedVariant === "outline";
  const isButton = isSegment || isOutline;
  const rippleRef = useRippleRef({ disabled: !ripple || inactive || readonly });
  const snapshot = useRef({ value, disabled: locked, readonly });
  useLayoutEffect(() => {
    snapshot.current = { value, disabled: locked, readonly };
  });
  const register = group?.register;
  useLayoutEffect(
    () => register?.(() => ({ ...snapshot.current, element: input.current! })),
    [register, input],
  );
  const committedState = useRef({ checked, indeterminate });
  useLayoutEffect(() => () => { held.current = false; }, []);
  useLayoutEffect(() => {
    committedState.current = { checked, indeterminate };
  });
  useLayoutEffect(() => {
    if (inactive || readonly) held.current = false;
  }, [inactive, readonly]);
  function toggle(next?: boolean, event?: Event) {
    if (locked || readonly) return;
    if (group) {
      group.toggle(value, next, event);
      return;
    }
    const current = readChecked ? readChecked() : model;
    const selected = next ?? !isChecked(current, value);
    if (Array.isArray(current)) {
      const changed = toggleChoice(current, value, selected);
      if (same(changed, current)) return;
      onChange?.(changed, event);
    } else {
      if (selected === current) return;
      onChange?.(selected, event);
    }
    form.notify?.("change");
  }
  useImperativeHandle(ref, () => ({
    toggle,
    focus(options) {
      if (!inactive) input.current?.focus(options);
    },
    blur() {
      input.current?.blur();
    },
  }));
  const colors = {
    ...style,
    "--mp-internal-checkbox-instance-checked-color": checkedColor,
    "--mp-internal-checkbox-instance-unchecked-color": uncheckedColor,
    "--mp-internal-checkbox-instance-size":
      positiveLength(iconSize, "") || undefined,
  } as CSSProperties;
  const custom = renderCheckbox ?? group?.renderCheckbox;
  const fallback = (
    <span className={base + "__icon"}>
      {indeterminate ? (
        <span className={base + "__mark"} />
      ) : checked ? (
        <svg className={base + "__check"} viewBox="0 0 12 12" focusable="false">
          <path
            d="M2 6l2.5 2.5L10 3"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      ) : null}
    </span>
  );
  const labelContent = typeof children === "function" ? children({ checked }) : children;
  const inputNode = (
    <input
      autoComplete="off"
      {...attrs}
      ref={input}
      id={fieldId}
      className={base + "__input"}
      type="checkbox"
      name={name ?? group?.name}
      value={String(value)}
      checked={checked}
      disabled={inactive}
      aria-label={ariaLabel ?? attrs["aria-label"]}
      aria-readonly={readonly || attrs["aria-readonly"]}
      aria-describedby={group ? description : describe(description)}
      aria-invalid={invalid || attrs["aria-invalid"]}
      onClick={(event) => {
        const node = event.currentTarget;
        const native = event.nativeEvent;
        onClick?.(event);
        afterNativeFieldEvent(native, () => {
          // Canceled native activation rolls back both DOM properties at the end of dispatch.
          if (!native.defaultPrevented || input.current !== node) return;
          node.checked = committedState.current.checked;
          node.indeterminate = committedState.current.indeterminate;
        });
      }}
      onChange={(event) => {
        // Native activation clears indeterminate. Restore it before callbacks can commit new props.
        event.currentTarget.indeterminate = committedState.current.indeterminate;
        if (!event.nativeEvent.defaultPrevented) {
          toggle(event.currentTarget.checked, event.nativeEvent);
        }
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (
          event.defaultPrevented ||
          event.nativeEvent.isComposing ||
          event.keyCode === 229 ||
          inactive ||
          readonly ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey
        ) {
          held.current = false;
          return;
        }
        if (event.key === " " || event.key === "Enter")
          event.preventDefault();
        if (event.key === " ") held.current = true;
        if (event.key === "Enter" && !event.repeat)
          event.currentTarget.click();
      }}
      onKeyUp={(event) => {
        onKeyUp?.(event);
        if (event.nativeEvent.isComposing || event.keyCode === 229) {
          held.current = false;
          return;
        }
        if (event.key !== " ") return;
        const activate =
          held.current &&
          !event.defaultPrevented &&
          !inactive &&
          !readonly &&
          !event.altKey &&
          !event.ctrlKey &&
          !event.metaKey;
        held.current = false;
        event.preventDefault();
        if (activate) event.currentTarget.click();
      }}
      onFocus={(event) => {
        onFocus?.(event);
        form.notify?.("focus");
      }}
      onBlur={(event) => {
        held.current = false;
        onBlur?.(event);
        form.notify?.("blur");
      }}
    />
  );
  return (
    <label
      className={[
        base,
        isSegment && base + "--segment",
        isButton && base + "--variant-" + resolvedVariant,
        isButton && !group && base + "--size-" + resolvedSize,
        resolvedStatus && base + "--status-" + resolvedStatus,
        checked && base + "--checked",
        indeterminate && base + "--indeterminate",
        inactive && base + "--disabled",
        readonly && base + "--readonly",
        invalid && base + "--error",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={colors}
      aria-disabled={inactive || undefined}
    >
      {isButton ? (
        <>
          {inputNode}
          <span className={base + "__button-label"}>{labelContent}</span>
          {isOutline && (
            <>
              <span className={base + "__border"} aria-hidden="true" />
              <span className={base + "__border-state"} aria-hidden="true" />
            </>
          )}
        </>
      ) : (
        <>
          <span className={base + "__control"} ref={rippleRef}>
            {inputNode}
            <span
              className={base + "__visual"}
              aria-hidden={custom ? undefined : true}
            >
              {custom
                ? custom({ checked, disabled: inactive, indeterminate })
                : ((indeterminate
                    ? indeterminateIcon
                    : checked
                      ? checkedIcon
                      : uncheckedIcon) ?? fallback)}
            </span>
          </span>
          {children != null && (
            <span className={base + "__label"}>{labelContent}</span>
          )}
        </>
      )}
    </label>
  );
});

const GroupControl = forwardRef<
  CheckboxGroupInstance,
  Omit<
    CheckboxGroupProps,
    | "defaultValue"
    | keyof ChoicePresentationProps<CheckboxValue[] | null>
    | "options"
    | "fieldNames"
    | "onLoadError"
  > &
    Pick<
      CheckboxGroupProps,
      "aria-label" | "aria-labelledby" | "aria-describedby"
    > & {
      normalized: CheckboxOption[];
      hasOptions: boolean;
      loading?: boolean;
      readValue?: () => CheckboxValue[] | null;
      restoreValue?: (select: (initial: CheckboxValue[] | null, current: CheckboxValue[] | null) => CheckboxValue[] | null) => CheckboxValue[] | null;
      readResetRevision?: () => number;
    }
>(function CheckboxGroup(
  {
    value,
    readValue,
    restoreValue,
    readResetRevision,
    max,
    variant = "default",
    size,
    status,
    orientation = "horizontal",
    block,
    disabled,
    readOnly,
    error,
    name,
    ariaLabel,
    normalized,
    hasOptions,
    loading,
    onChange,
    renderLabel,
    renderCheckbox,
    children,
    id,
    className,
    ...attrs
  },
  ref,
) {
  const form = useContext(FormFieldContext),
    fieldId = useFieldId(id, form.register);
  const { describe } = useFormErrorDescription();
  const locked = disabled ?? form.disabled,
    readonly = readOnly ?? form.readOnly,
    invalid = error ?? form.invalid,
    resolvedSize = size ?? form.size ?? "md",
    isSegment = variant === "capsule" || variant === "enclosed",
    isButton = isSegment || variant === "outline";
  const current = value ?? [];
  const entries = useRef(new Set<() => Entry>());
  const handledResets = useRef(new WeakSet<Event>());
  const register = useCallback((read: () => Entry) => {
    const list = entries.current;
    list.add(read);
    return () => {
      list.delete(read);
    };
  }, []);
  function readSelection() {
    return (readValue ? readValue() : value) ?? [];
  }
  function resetForm(owner: HTMLFormElement, event: Event) {
    if (!restoreValue || handledResets.current.has(event)) return readSelection();
    handledResets.current.add(event);
    const members = Array.from(entries.current, read => read()).filter(entry => entry.element);
    const owned = new Set(members.filter(entry => entry.element.form === owner).map(entry => entry.value));
    const spansForms = members.some(entry => entry.element.form !== owner);
    return restoreValue((initial, current) => {
      if (!spansForms) return initial;
      const selected = current ?? [];
      const next = selected.filter(key => !owned.has(key));
      next.push(...(initial ?? []).filter(key => owned.has(key)));
      return same(selected, next) ? current : next;
    }) ?? [];
  }
  function change(current: CheckboxValue[], next: CheckboxValue[], event?: Event) {
    if (locked || readonly || same(current, next)) return;
    onChange?.([...next], event);
    form.notify?.("change");
  }
  function toggle(value: CheckboxValue, checked?: boolean, event?: Event) {
    const current = readSelection();
    change(current, toggleChoice(current, value, checked ?? !current.includes(value), max), event);
  }
  function bulk(inverse: boolean) {
    const current = readSelection();
    if (locked || readonly) return [...current];
    const candidates = Array.from(entries.current, (read) => read())
      .filter((entry) => entry.element)
      .sort((a, b) => {
        const position = a.element.compareDocumentPosition(b.element);
        return position & 1 ? 0 : position & 4 ? -1 : position & 2 ? 1 : 0;
      });
    const next = bulkChoices(current, candidates, inverse, max);
    change(current, next);
    return [...next];
  }
  useImperativeHandle(ref, () => ({
    checkAll: () => bulk(false),
    inverseAll: () => bulk(true),
  }));
  return (
    <Context.Provider
      value={{
        value: current,
        variant,
        size: resolvedSize,
        status: status ?? form.status,
        name,
        disabled: locked,
        readOnly: readonly,
        error: invalid,
        max,
        renderCheckbox,
        register,
        toggle,
        resetForm,
        readResetRevision,
      }}
    >
      <div
        {...attrs}
        id={fieldId}
        role="group"
        aria-label={ariaLabel ?? attrs["aria-label"]}
        aria-labelledby={
          attrs["aria-labelledby"] ??
          (ariaLabel || attrs["aria-label"] ? undefined : form.labelId)
        }
        aria-disabled={locked || attrs["aria-disabled"]}
        aria-busy={loading || attrs["aria-busy"]}
        aria-describedby={describe(mergeDescription(attrs["aria-describedby"]))}
        className={[
          base + "-group",
          base +
            "-group--" +
            (orientation === "vertical" ? "vertical" : "horizontal"),
          isButton && base + "-group--size-" + resolvedSize,
          isSegment && base + "-group--segment",
          isButton && base + "-group--variant-" + variant,
          block && base + "-group--block",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {!hasOptions
          ? children
          : normalized.map((option) => (
              <PresentedCheckbox
                key={typeof option.value + ":" + String(option.value)}
                value={option.value}
                disabled={option.disabled}
                readOnly={option.readonly}
                indeterminate={option.indeterminate}
              >
                {({ checked }) =>
                  renderLabel
                    ? renderLabel({ data: option, checked })
                    : typeof option.label === "function"
                      ? option.label(option, checked)
                      : option.label
                }
              </PresentedCheckbox>
            ))}
      </div>
    </Context.Provider>
  );
});

const originalDefinitions = { ...checkboxProps };
type ConfigurableDefaults = Pick<CheckboxProps, keyof typeof checkboxProps>;
function setPropsDefaults(defaults: Partial<ConfigurableDefaults>) {
  for (const [key, value] of Object.entries(defaults)) {
    if (!Object.hasOwn(originalDefinitions, key)) continue;
    const definition = originalDefinitions[key as keyof ConfigurableDefaults];
    const descriptor =
      typeof definition === "object" && "type" in definition
        ? definition
        : { type: definition };
    const resolved = Array.isArray(value) ? () => [...value] : value;
    Object.assign(checkboxProps, {
      [key]: { ...descriptor, default: resolved },
    });
  }
}
function readCheckboxDefaults(): Partial<ConfigurableDefaults> {
  const defaults: Partial<ConfigurableDefaults> = {};
  for (const key of Object.keys(
    originalDefinitions,
  ) as (keyof ConfigurableDefaults)[]) {
    const definition = checkboxProps[key];
    if (definition === originalDefinitions[key]) continue;
    const configured = (definition as { default?: unknown }).default;
    // Array defaults get a fresh copy per mounted control. Callback props stay callable.
    const value =
      typeof configured === "function" &&
      ["checked", "defaultChecked", "emptyValues"].includes(key)
        ? configured()
        : configured;
    Object.assign(defaults, { [key]: value });
  }
  return defaults;
}

const PresentedCheckbox = forwardRef<CheckboxInstance, CheckboxProps>(
  function Checkbox(props, ref) {
    const [defaults] = useState(readCheckboxDefaults);
    const resolved = { ...props };
    for (const key of Object.keys(defaults) as (keyof ConfigurableDefaults)[]) {
      if (resolved[key] === undefined)
        Object.assign(resolved, { [key]: defaults[key] });
    }
    const { control, presentation } = splitPresentation<Model, CheckboxProps>(
      resolved,
    );
    const [isolate] = useState(Boolean(control.uninjectGroupContext));
    const { checked, defaultChecked = false, onChange, onValueChange, ...rest } = { ...control, uninjectGroupContext: isolate };
    const group = useContext(Context),
      form = useContext(FormFieldContext);
    useFieldEmptyValues(form, presentation.emptyValues, !group || isolate);
    const presented =
      (!group || isolate) &&
      ((presentation.readPretty ?? form.readPretty) ||
        (presentation.editMode ?? form.editMode ?? "direct") !== "direct");
    const fieldId = useFieldId(props.id, presented ? form.register : undefined);
    const { current, readCurrent, restoreDefault, readRevision, publish } = useChoiceModel(
      checked,
      defaultChecked,
      onChange,
      onValueChange,
    );
    const editor = useRef<FieldEditorHandle>(null);
    const inner = useRef<CheckboxInstance>(null);
    useImperativeHandle(
      ref,
      () => ({
        toggle(next) {
          inner.current?.toggle(next);
        },
        focus(options) {
          if (inner.current) inner.current.focus(options);
          else editor.current?.focus();
        },
        blur() {
          if (editor.current) editor.current.blur();
          else inner.current?.blur();
        },
      }),
      [],
    );
    if (!presented)
      return (
        <Control {...rest} ref={inner} checked={current} readChecked={readCurrent}
          restoreChecked={restoreDefault} readResetRevision={readRevision} onChange={publish} />
      );
    return (
      <ChoicePresentation
        editorRef={editor}
        presentation={presentation}
        value={current}
        publish={publish}
        id={fieldId}
        attrs={{ ...rest, "aria-label": rest.ariaLabel ?? rest["aria-label"] }}
        blocked={Boolean(
          (rest.disabled ?? form.disabled) || (rest.readOnly ?? form.readOnly),
        )}
        clearFallback={
          typeof defaultChecked === "boolean"
            ? false
            : Array.isArray(current)
              ? []
              : defaultChecked
        }
        resetControlOnClose
        renderControl={(draft, update, pending, readDraft) => (
          <Control
            {...rest}
            ref={inner}
            id={fieldId}
            className={undefined}
            style={undefined}
            disabled={pending || (rest.disabled ?? form.disabled)}
            checked={draft}
            readChecked={readDraft}
            onChange={update}
          />
        )}
      />
    );
  },
);

const PresentedGroup = forwardRef<
  CheckboxGroupInstance,
  CheckboxGroupProps
>(function CheckboxGroup(props, ref) {
  const { control, presentation } = splitPresentation<
    CheckboxValue[] | null,
    CheckboxGroupProps
  >(props);
  const {
    value,
    defaultValue = [],
    onChange,
    onValueChange,
    options,
    onLoadError,
    fieldNames,
    ...rest
  } = control;
  const form = useContext(FormFieldContext);
  useFieldEmptyValues(form, presentation.emptyValues);
  const reading = presentation.readPretty ?? form.readPretty;
  const presented =
    reading ||
    (presentation.editMode ?? form.editMode ?? "direct") !== "direct";
  const fieldId = useFieldId(props.id, presented ? form.register : undefined);
  const { current, readCurrent, restoreDefault, readRevision, publish } = useChoiceModel<CheckboxValue[] | null>(
    value,
    defaultValue,
    onChange,
    onValueChange,
  );
  const locked = rest.disabled ?? form.disabled,
    readonly = rest.readOnly ?? form.readOnly;
  const { normalized, loading } = useChoiceOptions(
    options,
    fieldNames,
    Boolean(locked || readonly || reading),
    onLoadError,
  );
  const inner = useRef<CheckboxGroupInstance>(null);
  const accepted = useRef(current);
  useLayoutEffect(() => { accepted.current = current; }, [current]);
  useImperativeHandle(
    ref,
    () => ({
      checkAll: () => inner.current?.checkAll() ?? [...(accepted.current ?? [])],
      inverseAll: () => inner.current?.inverseAll() ?? [...(accepted.current ?? [])],
    }),
    [],
  );
  const groupControl = {
    ...rest,
    loading,
    normalized,
    hasOptions: options !== undefined,
  };
  if (!presented)
    return (
      <GroupControl
        {...groupControl}
        ref={inner}
        value={current}
        readValue={readCurrent}
        restoreValue={restoreDefault}
        readResetRevision={readRevision}
        onChange={publish}
      />
    );
  return (
    <ChoicePresentation
      presentation={presentation}
      value={current}
      publish={publish}
      id={fieldId}
      attrs={{ ...rest, "aria-label": rest.ariaLabel ?? rest["aria-label"] }}
      choices={normalized}
      clearFallback={[]}
      blocked={Boolean(locked || readonly)}
      resetControlOnClose
      renderControl={(draft, update, pending, readDraft) => (
        <GroupControl
          {...groupControl}
          ref={inner}
          id={fieldId}
          className={undefined}
          style={undefined}
          disabled={pending || locked}
          value={draft}
          readValue={readDraft}
          onChange={update}
        />
      )}
    />
  );
});
export const CheckboxGroup = withPropsDefaults<CheckboxGroupProps, CheckboxGroupInstance>(PresentedGroup, checkboxGroupProps);
export const Checkbox = Object.assign(PresentedCheckbox, {
  Group: CheckboxGroup,
  setPropsDefaults,
});
