"use client";
import {
  forwardRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { FieldDecorator as Shell } from "../_components/FieldDecorator";
import { FieldClearButton } from "../_components/FieldClearButton";
import type { InputProps } from "../input/props";
import { useI18n } from "../locale-provider/LocaleProvider";

export const fieldLoadingModes = ["default", "line"] as const;
export type FieldLoadingMode = (typeof fieldLoadingModes)[number];
export type FieldDecoratorVariant = NonNullable<InputProps["variant"]>;
export type FieldDecoratorSize = NonNullable<InputProps["size"]>;
export type FieldDecoratorInstance = HTMLElement;
export type OpenTriggerTarget = "field" | "icon";
export interface FieldLoadingProps {
  loading?: boolean;
  loadingMode?: FieldLoadingMode;
}
export interface FieldDecoratorProps
  extends
    Omit<HTMLAttributes<HTMLElement>, "prefix" | "onClear">,
    FieldLoadingProps {
  tag?: "span" | "div";
  value?: unknown;
  size?: FieldDecoratorSize;
  variant?: FieldDecoratorVariant;
  hint?: boolean;
  hintCenter?: boolean;
  line?: boolean;
  focused?: boolean;
  error?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  clearable?: boolean;
  composing?: boolean;
  cursor?: CSSProperties["cursor"];
  textColor?: string;
  focusColor?: string;
  blurColor?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  loadingIcon?: ReactNode;
  renderClearIcon?: InputProps["renderClearIcon"];
  onClear?: InputProps["onClear"];
  placeholder?: string;
}
export { fieldLoadingProps, fieldDecoratorProps } from "./props";
import { fieldDecoratorProps } from "./props";
type Defaults = Pick<FieldDecoratorProps, keyof typeof fieldDecoratorProps>;
const defaults: Partial<Defaults> = {};
const originalDefinitions = { ...fieldDecoratorProps };
function setPropsDefaults(next: Partial<Defaults>) {
  for (const [key, value] of Object.entries(next)) {
    if (!Object.hasOwn(originalDefinitions, key)) continue;
    const original = originalDefinitions[key as keyof Defaults];
    if (value === undefined) {
      Reflect.deleteProperty(defaults, key);
      Reflect.set(fieldDecoratorProps, key, original);
    } else {
      Reflect.set(defaults, key, value);
      Reflect.set(fieldDecoratorProps, key, {
        ...(typeof original === "object" ? original : { type: original }),
        default: value,
      });
    }
  }
}
const Decorator = forwardRef<FieldDecoratorInstance, FieldDecoratorProps>(
  function FieldDecorator(input, ref) {
    const props = { ...input };
    for (const [key, value] of Object.entries(defaults)) {
      if (props[key as keyof Defaults] === undefined)
        Reflect.set(props, key, value);
    }
    const {
      tag,
      id,
      value,
      size = "md",
      variant = "outline",
      disabled = false,
      readOnly = false,
      hint = false,
      hintCenter,
      line,
      focused = false,
      composing = false,
      error,
      loading,
      loadingMode,
      loadingIcon,
      prefix,
      suffix,
      clearable,
      onClear,
      renderClearIcon,
      cursor,
      textColor,
      focusColor,
      blurColor,
      placeholder,
      children,
      className,
      style,
      ...attrs
    } = props;
    const { t } = useI18n();
    const filled = Array.isArray(value)
      ? value.length > 0
      : value != null && value !== "";
    return (
      <Shell
        tag={tag}
        rootRef={ref}
        rootAttrs={{
          ...attrs,
          style: { ...style, ...(!disabled && cursor ? { cursor } : {}) },
        }}
        className={className}
        id={id}
        size={size}
        variant={variant}
        disabled={disabled}
        readOnly={readOnly}
        hint={hint}
        hintCenter={hintCenter}
        line={line}
        focused={focused}
        composing={composing}
        error={error}
        filled={filled}
        loading={loading}
        loadingMode={loadingMode}
        loadingIcon={loadingIcon}
        textColor={textColor}
        focusColor={focusColor}
        blurColor={blurColor}
        placeholder={placeholder}
        prefix={prefix}
        suffix={suffix}
        clearButton={
          clearable && filled && !disabled && !readOnly ? (
            <FieldClearButton
              label={t("common.clear")}
              renderIcon={renderClearIcon}
              onClear={(event) => onClear?.(event)}
            />
          ) : undefined
        }
      >
        {children}
      </Shell>
    );
  },
);
export const FieldDecorator = Object.assign(Decorator, { setPropsDefaults });
export default FieldDecorator;
