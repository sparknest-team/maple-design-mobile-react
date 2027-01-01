"use client";
import { useControlledWarning } from "../_utils/use-controlled-warning";
import type { FieldEditorHandle } from "../_components/FieldEditor";
import { anchorDirection } from "../trigger/anchor-direction";
import { orientationProp } from "../_utils/orientation-prop";
import { fieldEditModeProp } from "../_components/field-edit-mode";
import { popupContainerProp } from "../_utils/popup-container-prop";
import type { NativeDataAttributes } from "../utils/text-input-value";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useNativeCheckedReset } from "../_utils/native-field-reset";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useId,
  useImperativeHandle,
  useState,
  useRef,
  type CSSProperties,
  type InputHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { FormFieldContext, mergeDescription, useFieldEmptyValues, useFormErrorDescription } from "../form/context";
import {
  ChoicePresentation,
  splitPresentation,
  useChoiceModel,
  type ChoicePresentationProps,
} from "../checkbox/ChoicePresentation";
import {
  useChoiceOptions,
  type ChoiceOptions,
} from "../checkbox/use-choice-options";
import { useRippleRef } from "../ripple";
import type {
  ChoiceFieldNames,
  ChoiceOption as RadioOption,
} from "../checkbox/choice-options";
import { positiveLength, positiveLengthProp } from "../utils/size-length";
import {
  componentSizes,
  semanticStatuses,
  type ComponentSize,
  type SemanticStatus,
} from "../utils/constants";
export type { RadioOption };
export type RadioValue = string | number | boolean;
type Model = RadioValue | null;
export const radioVariants = ["default", "capsule", "enclosed", "outline"] as const;
export type RadioVariant = (typeof radioVariants)[number];
export interface RadioExpose {
  select(): void;
  focus(options?: FocusOptions): void;
  blur(): void;
}
export type RadioInstance = RadioExpose;
export type RadioGroupInstance = HTMLDivElement;
type VisualState = { checked: boolean; disabled: boolean };
export interface RadioSlots {
  children?: ReactNode | ((state: VisualState) => ReactNode);
  renderRadio?: (state: VisualState) => ReactNode;
  checkedIcon?: ReactNode;
  uncheckedIcon?: ReactNode;
}
export interface RadioGroupSlots {
  children?: ReactNode;
  renderRadio?: RadioSlots["renderRadio"];
  renderLabel?: (state: { data: RadioOption; checked: boolean }) => ReactNode;
}
interface Appearance {
  variant?: RadioVariant;
  size?: ComponentSize;
  status?: SemanticStatus;
  disabled?: boolean;
  readOnly?: boolean;
  name?: string;
  ariaLabel?: string;
}
export interface RadioProps
  extends
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      | "value"
      | "defaultValue"
      | "onChange"
      | "children"
      | "checked"
      | "defaultChecked"
      | "size"
    >,
    NativeDataAttributes,
    Appearance,
    RadioSlots,
    ChoicePresentationProps<Model> {
  checked?: Model;
  defaultChecked?: Model;
  value?: RadioValue;
  uninjectGroupContext?: boolean;
  checkedColor?: string;
  uncheckedColor?: string;
  iconSize?: number | string;
  ripple?: boolean;
  onChange?: (value: Model, event?: Event) => void;
}
export interface RadioGroupProps
  extends
    Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange">,
    Appearance,
    RadioGroupSlots,
    ChoicePresentationProps<Model> {
  value?: Model;
  defaultValue?: Model;
  options?: ChoiceOptions;
  fieldNames?: ChoiceFieldNames;
  orientation?: "horizontal" | "vertical";
  block?: boolean;
  onChange?: (value: Model, event?: Event) => void;
  onLoadError?: (reason: unknown) => void;
}
export type RadioEmits = Pick<
  RadioProps,
  "onChange" | "onClick" | "onFocus" | "onBlur" | "onOpenChange"
>;
export type RadioGroupEmits = Pick<
  RadioGroupProps,
  "onChange" | "onLoadError" | "onOpenChange"
>;
const appearanceProps = {
  variant: {
    type: String,
    default: "default",
    validator: (value: unknown) => value === "default" || value === "capsule" || value === "enclosed" || value === "outline",
  },
  size: { type: String, validator: (value: ComponentSize) => componentSizes.includes(value) },
  status: { type: String, validator: (value: SemanticStatus) => semanticStatuses.includes(value) },
  disabled: { type: Boolean, default: undefined },
  readOnly: { type: Boolean, default: undefined },
  name: String,
  ariaLabel: String,
};
const fieldProps = {
  clearable: Boolean,
  emptyValue: { default: undefined },
  emptyValues: Array,
  emptyText: String,
  editMode: fieldEditModeProp,
  readPretty: { type: Boolean, default: undefined },
  beforeCommit: Function,
  open: { type: Boolean, default: undefined },
  defaultOpen: Boolean,
  popupContainer: popupContainerProp,
};
export const radioProps = {
  ...fieldProps,
  ...appearanceProps,
  checked: { type: [String, Number, Boolean], default: undefined },
  defaultChecked: { type: [String, Number, Boolean], default: null },
  value: { type: [String, Number, Boolean], default: true },
  iconSize: positiveLengthProp,
  checkedColor: String,
  uncheckedColor: String,
  ripple: { type: Boolean, default: true },
  uninjectGroupContext: Boolean,
} as const;
export const radioGroupProps = {
  ...fieldProps,
  ...appearanceProps,
  value: { type: [String, Number, Boolean], default: undefined },
  defaultValue: { type: [String, Number, Boolean], default: null },
  options: [Array, Function],
  fieldNames: Object,
  orientation: orientationProp,
  block: { type: Boolean, default: false },
} as const;
const base = "mp-radio";
interface Member {
  node: HTMLInputElement;
  value: RadioValue;
  checked: boolean;
  select: (event?: Event) => void;
}
function useNavigation() {
  const members = useRef(new Map<HTMLInputElement, () => Member>());
  const readMembers = useCallback(() => Array.from(members.current.values(), get => get()), []);
  const ordered = useCallback(
    () =>
      readMembers()
        .filter((item) => !item.node.matches(":disabled"))
        .sort((a, b) => {
          if (a.node === b.node) return 0;
          const order = a.node.compareDocumentPosition(b.node);
          return order & 1 ? 0 : order & 4 ? -1 : 1;
        }),
    [readMembers],
  );
  const refresh = useCallback(() => {
    const items = ordered(),
      entry = items.find((item) => item.checked) ?? items[0];
    for (const item of items) item.node.tabIndex = item === entry ? 0 : -1;
  }, [ordered]);
  const register = useCallback(
    (node: HTMLInputElement, get: () => Member) => {
      const map = members.current;
      map.set(node, get);
      refresh();
      return () => {
        map.delete(node);
        refresh();
      };
    },
    [refresh],
  );
  function navigate(event: ReactKeyboardEvent<HTMLDivElement>) {
    const { key, target } = event;
    if (
      event.defaultPrevented ||
      event.nativeEvent.isComposing ||
      event.keyCode === 229 ||
      event.repeat ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      ![
        "Home",
        "End",
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
      ].includes(key)
    )
      return;
    const items = ordered(),
      from = items.findIndex((item) => item.node === target);
    if (from === -1) return;
    event.preventDefault();
    event.stopPropagation();
    const node = items[from].node;
    const rtl = anchorDirection(node, "ltr") === "rtl";
    const step =
      key === "ArrowUp" || key === (rtl ? "ArrowRight" : "ArrowLeft") ? -1 : 1;
    const index =
      key === "Home"
        ? 0
        : key === "End"
          ? items.length - 1
          : (from + step + items.length) % items.length;
    const destination = items[index].node;
    const registered = members.current.get(destination);
    destination.focus();
    // Focus callbacks can synchronously change or unregister this radio.
    if (registered && members.current.get(destination) === registered) {
      registered().select(event.nativeEvent);
    }
  }
  useLayoutEffect(refresh);
  return { refresh, register, navigate, readMembers };
}
interface Group extends Appearance {
  value: Model;
  readValue: () => Model;
  change: (next: Model, event?: Event) => void;
  navigation: ReturnType<typeof useNavigation>;
  restoreForReset?: (owner: HTMLFormElement, event: Event) => Model;
  readResetRevision?: () => number;
  renderRadio?: RadioSlots["renderRadio"];
}
function isStandaloneRadioChecked(checked: Model | undefined, value: RadioValue): boolean {
  if (typeof checked === "boolean" && typeof value !== "boolean") {
    return checked;
  }
  return Object.is(checked, value);
}

const GroupContext = createContext<Group | null>(null);
type CoreProps = Omit<
  RadioProps,
  keyof ChoicePresentationProps<Model> | "defaultChecked"
> &
  Pick<RadioProps, "aria-label" | "aria-describedby" | "aria-labelledby"> &
  { readValue?: () => Model; restoreValue?: () => Model; readResetRevision?: () => number };
const RadioControl = forwardRef<RadioInstance, CoreProps>(function RadioControl(
  {
    checked: checkedProp = null,
    readValue,
    restoreValue,
    readResetRevision,
    value = true,
    onChange,
    uninjectGroupContext,
    variant = "default",
    size,
    status,
    checkedColor,
    uncheckedColor,
    iconSize,
    ripple = true,
    disabled,
    readOnly,
    name,
    ariaLabel,
    renderRadio,
    checkedIcon,
    uncheckedIcon,
    children,
    className,
    style,
    ...attrs
  },
  ref,
) {
  const outer = useContext(GroupContext),
    group = uninjectGroupContext ? null : outer,
    form = useContext(FormFieldContext);
  const { describe } = useFormErrorDescription();
  const held = useRef(false);
  useLayoutEffect(() => () => { held.current = false; }, []);
  const { inputAttrs: _removedInputAttrs, ...native } = attrs as typeof attrs & { inputAttrs?: unknown };
  const description = mergeDescription(native["aria-describedby"]);
  const generated = useId(),
    id = native.id ?? generated;
  const checked = group ? Object.is(group.value, value) : isStandaloneRadioChecked(checkedProp, value),
    inactive = Boolean(group ? group.disabled || disabled : disabled ?? form.disabled),
    readonly = Boolean(group ? group.readOnly || readOnly : readOnly ?? form.readOnly);
  const resolvedVariant = group?.variant ?? variant;
  const resolvedSize = group?.size ?? size ?? form.size ?? "md";
  const resolvedStatus = status ?? group?.status ?? form.status;
  const isSegment = resolvedVariant === "capsule" || resolvedVariant === "enclosed";
  const isOutline = resolvedVariant === "outline";
  const isButton = isSegment || isOutline;
  const input = useNativeCheckedReset(native.form, checked, (owner, event) => {
    held.current = false;
    const read = group ? group.readValue : readValue;
    const next = group?.restoreForReset ? group.restoreForReset(owner, event)
      : !group && restoreValue ? restoreValue()
        : read ? read() : checkedProp;
    return group ? Object.is(next, value) : isStandaloneRadioChecked(next, value);
  }, group?.readResetRevision ?? readResetRevision);
  function select(event?: Event) {
    const current = group ? group.readValue() : readValue ? readValue() : checkedProp;
    const alreadyChecked = group ? Object.is(current, value) : isStandaloneRadioChecked(current, value);
    if (inactive || readonly || input.current?.matches(":disabled") || alreadyChecked) return;
    if (group) group.change(value, event);
    else {
      onChange?.(value, event);
      form.notify?.("change");
    }
  }
  useImperativeHandle(ref, () => ({
    select,
    focus(opts) {
      if (!inactive) input.current?.focus(opts);
    },
    blur() {
      input.current?.blur();
    },
  }));
  const rippleRef = useRippleRef({ disabled: !ripple || inactive || readonly });
  const snapshot = useRef({ checked, select, value });
  useLayoutEffect(() => {
    snapshot.current = { checked, select, value };
    if (inactive || readonly) held.current = false;
  });
  const register = group?.navigation.register,
    refresh = group?.navigation.refresh;
  useLayoutEffect(() => {
    const node = input.current;
    if (node && register)
      return register(node, () => ({ node, ...snapshot.current }));
  }, [register, input]);
  useLayoutEffect(() => {
    refresh?.();
  });
  const fieldRegister = group ? undefined : form.register;
  useLayoutEffect(() => fieldRegister?.(id), [fieldRegister, id]);
  const state = { checked, disabled: inactive },
    custom = renderRadio ?? group?.renderRadio,
    label = typeof children === "function" ? children(state) : children;
  return (
    <label
      className={[
        base,
        isSegment && base + "--segment",
        isButton && base + "--variant-" + resolvedVariant,
        isButton && !group && base + "--size-" + resolvedSize,
        resolvedStatus && base + "--status-" + resolvedStatus,
        checked && base + "--checked",
        inactive && base + "--disabled",
        readonly && base + "--readonly",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={
        {
          ...style,
          "--mp-internal-radio-instance-checked": checkedColor,
          "--mp-internal-radio-instance-unchecked": uncheckedColor,
          "--mp-internal-radio-instance-size":
            positiveLength(iconSize, "") || undefined,
        } as CSSProperties
      }
    >
      <input
        autoComplete="off"
        {...native}
        ref={input}
        id={id}
        className={base + "__input"}
        type="radio"
        value={String(value)}
        name={name ?? group?.name}
        defaultChecked={undefined}
        defaultValue={undefined}
        aria-checked={undefined}
        checked={checked}
        disabled={inactive}
        tabIndex={inactive ? undefined : group ? (checked ? 0 : -1) : 0}
        aria-label={ariaLabel ?? native["aria-label"]}
        aria-readonly={readonly || native["aria-readonly"]}
        aria-invalid={resolvedStatus === "danger" ? true : native["aria-invalid"]}
        aria-describedby={group ? description : describe(description)}
        onChange={(event) => {
          if (!event.nativeEvent.defaultPrevented) select(event.nativeEvent);
        }}
        onFocus={(event) => {
          native.onFocus?.(event);
          form.notify?.("focus");
        }}
        onBlur={(event) => {
          held.current = false;
          native.onBlur?.(event);
          form.notify?.("blur");
        }}
        onKeyDown={(event) => {
          native.onKeyDown?.(event);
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
          native.onKeyUp?.(event);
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
            !event.ctrlKey &&
            !event.altKey &&
            !event.metaKey;
          held.current = false;
          event.preventDefault();
          if (activate) event.currentTarget.click();
        }}
      />
      {isButton ? (
        <>
          <span className={base + "__button-label"}>{label}</span>
          {isOutline && (
            <>
              <span className={base + "__border"} aria-hidden="true" />
              <span className={base + "__border-state"} aria-hidden="true" />
            </>
          )}
        </>
      ) : custom ? (
        custom(state)
      ) : (
        <>
          <span
            className={base + "__control"}
            aria-hidden="true"
            ref={rippleRef}
          >
            {(checked ? checkedIcon : uncheckedIcon) ?? (
              <span className={base + "__icon"} />
            )}
          </span>
          {children != null && (
            <span className={base + "__label"}>{label}</span>
          )}
        </>
      )}
    </label>
  );
});
const RadioItemControl = forwardRef<RadioInstance, RadioProps>(function Radio(props, ref) {
  const { control, presentation } = splitPresentation<Model, RadioProps>(props);
  const [isolate] = useState(Boolean(control.uninjectGroupContext));
  const { checked, defaultChecked = null, onChange, ...rest } = { ...control, uninjectGroupContext: isolate };
  const form = useContext(FormFieldContext),
    group = useContext(GroupContext);
  useControlledWarning({
    component: "Radio",
    controlled: (!group || isolate) && checked !== undefined,
    hasOnChange: Boolean(onChange),
    interactive: !(rest.disabled ?? form.disabled) && !(rest.readOnly ?? form.readOnly) && !(presentation.readPretty ?? form.readPretty),
    propName: "checked",
  });
  useFieldEmptyValues(form, presentation.emptyValues, !group || isolate);
  const { current, readCurrent, restoreDefault, readRevision, publish } = useChoiceModel(
    checked,
    defaultChecked,
    onChange,
  );
  const presented =
    (!group || isolate) &&
    ((presentation.readPretty ?? form.readPretty) ||
      (presentation.editMode ?? form.editMode ?? "direct") !== "direct");
  const generated = useId(),
    id = rest.id ?? generated;
  const register = presented ? form.register : undefined;
  useLayoutEffect(() => register?.(id), [register, id]);
  const editor = useRef<FieldEditorHandle>(null);
  const inner = useRef<RadioInstance>(null);
  useImperativeHandle(
    ref,
    () => ({
      select() {
        inner.current?.select();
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
      <RadioControl
        {...rest}
        ref={inner}
        checked={current}
        readValue={readCurrent}
        restoreValue={restoreDefault}
        readResetRevision={readRevision}
        onChange={publish}
      />
    );
  return (
    <ChoicePresentation
      hostClass="mp-radio"
      editorRef={editor}
      id={id}
      presentation={presentation}
      value={current}
      publish={publish}
      clearFallback={defaultChecked}
      attrs={{
        ...rest,
        "aria-label":
          rest.ariaLabel ??
          rest["aria-label"],
      }}
      blocked={Boolean(
        (rest.disabled ?? form.disabled) || (rest.readOnly ?? form.readOnly),
      )}
      resetControlOnClose
      renderControl={(draft, update, pending, readDraft) => (
        <RadioControl
          {...rest}
          className={undefined}
          style={undefined}
          id={id}
          ref={inner}
          checked={draft}
          readValue={readDraft}
          disabled={pending || (rest.disabled ?? form.disabled)}
          onChange={update}
        />
      )}
    />
  );
});
const Item = withPropsDefaults<RadioProps, RadioInstance>(RadioItemControl, radioProps);
const RadioGroupElement = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function RadioGroupElement(props, ref) {
    const { describe } = useFormErrorDescription();
    return <div {...props} ref={ref} aria-describedby={describe(mergeDescription(props["aria-describedby"]))} />;
  },
);
const RadioGroupControl = forwardRef<RadioGroupInstance, RadioGroupProps>(
  function RadioGroup(props, ref) {
    const { control, presentation } = splitPresentation<Model, RadioGroupProps>(
      props,
    );
    const {
      value,
      defaultValue = null,
      onChange,
      options,
      fieldNames,
      onLoadError,
      renderLabel,
      renderRadio,
      ariaLabel,
      name,
      size,
      status,
      orientation,
      block,
      variant = "default",
      disabled,
      readOnly,
      children,
      ...attrs
    } = control;
    const { current, readCurrent, restoreDefault, readRevision, publish } = useChoiceModel(value, defaultValue, onChange);
    const handledResets = useRef(new WeakSet<Event>());
    const form = useContext(FormFieldContext),
      generated = useId(),
      id = attrs.id ?? generated,
      nav = useNavigation();
    useFieldEmptyValues(form, presentation.emptyValues);
    const locked = disabled ?? form.disabled,
      readonly = readOnly ?? form.readOnly;
    const reading = presentation.readPretty ?? form.readPretty;
    const { normalized, loading } = useChoiceOptions(
      options,
      fieldNames,
      Boolean(locked || readonly || reading),
      onLoadError,
    );
    const register = form.register;
    useLayoutEffect(() => register?.(id), [register, id]);
    const label = ariaLabel ?? attrs["aria-label"];
    function restoreForReset(owner: HTMLFormElement, event: Event): Model {
      if (handledResets.current.has(event)) return readCurrent();
      handledResets.current.add(event);
      const members = nav.readMembers();
      const others = members.filter(member => member.node.form !== owner);
      const owned = members.filter(member => member.node.form === owner);
      return restoreDefault((initial, selected) => {
        if (!others.length) return initial;
        if (others.some(member => Object.is(member.value, selected))) return selected;
        if (owned.some(member => Object.is(member.value, initial))) return initial;
        return owned.some(member => Object.is(member.value, selected)) ? null : selected;
      });
    }
    function renderGroup(
      selected: Model,
      change: (value: Model, event?: Event) => void,
      pending: boolean,
      readValue: () => Model,
      nativeReset = false,
    ) {
      const groupStatus = nativeReset ? status ?? form.status : status;
      return (
        <GroupContext.Provider
          value={{
            value: selected,
            readValue,
            change,
            name,
            disabled: pending || locked,
            readOnly: readonly,
            variant,
            size: size ?? form.size ?? "md",
            status: groupStatus,
            renderRadio,
            navigation: nav,
            restoreForReset: nativeReset ? restoreForReset : undefined,
            readResetRevision: nativeReset ? readRevision : undefined,
          }}
        >
          <RadioGroupElement
            {...attrs}
            id={id}
            ref={ref}
            role="radiogroup"
            aria-label={label}
            aria-labelledby={
              attrs["aria-labelledby"] ?? (label ? undefined : form.labelId)
            }
            aria-disabled={pending || locked || attrs["aria-disabled"]}
            aria-readonly={readonly || attrs["aria-readonly"]}
            aria-invalid={groupStatus === "danger" ? true : attrs["aria-invalid"]}
            aria-busy={loading || attrs["aria-busy"]}
            className={[
              base + "-group",
              base +
                "-group--" +
                (orientation === "vertical" ? "vertical" : "horizontal"),
              base + "-group--size-" + (size ?? form.size ?? "md"),
              (variant === "capsule" || variant === "enclosed") && base + "-group--segment",
              (variant === "capsule" || variant === "enclosed" || variant === "outline") && base + "-group--variant-" + variant,
              block && base + "-group--block",
              attrs.className,
            ]
              .filter(Boolean)
              .join(" ")}
            onKeyDown={(event) => {
              attrs.onKeyDown?.(event);
              nav.navigate(event);
            }}
          >
            {options === undefined
              ? children
              : normalized.map((option) => (
                  <Item
                    key={typeof option.value + ":" + option.value}
                    value={option.value}
                    disabled={option.disabled}
                    readOnly={option.readonly}
                  >
                    {({ checked }) =>
                      renderLabel
                        ? renderLabel({ data: option, checked })
                        : typeof option.label === "function"
                          ? option.label(option, checked)
                          : option.label
                    }
                  </Item>
                ))}
          </RadioGroupElement>
        </GroupContext.Provider>
      );
    }
    if (
      !reading &&
      (presentation.editMode ?? form.editMode ?? "direct") === "direct"
    )
      return renderGroup(
        current,
        (next, event) => {
          publish(next, event);
          form.notify?.("change");
        },
        false,
        readCurrent,
        true,
      );
    return (
      <ChoicePresentation
        hostClass="mp-radio-group"
        id={id}
        presentation={presentation}
        value={current}
        publish={publish}
        choices={normalized}
        clearFallback={defaultValue}
        attrs={{ ...attrs, "aria-label": label }}
        blocked={Boolean(locked || readonly)}
        resetControlOnClose
        renderControl={(selected, change, pending, readValue) => renderGroup(selected, change, pending, readValue)}
      />
    );
  },
);
export const RadioGroup = withPropsDefaults<RadioGroupProps, RadioGroupInstance>(
  RadioGroupControl, radioGroupProps,
);
export const Radio = Object.assign(Item, { Group: RadioGroup });
