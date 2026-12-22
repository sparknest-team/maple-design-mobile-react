"use client";
import type { FieldEditorHandle } from "../_components/FieldEditor";
import { usePortalDirection } from "../locale-provider/direction";
import { fieldEditModeProp } from "../_components/field-edit-mode";
import { popupContainerProp } from "../_utils/popup-container-prop";
import { isDevelopment } from "../_utils/development";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  createElement,
  forwardRef,
  useContext,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ComponentType,
  type HTMLAttributes,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import {
  FormFieldContext,
  mergeDescription,
  useFieldEmptyValues,
  useFormErrorDescription,
  useFormField,
} from "../form/context";
import {
  ChoicePresentation,
  splitPresentation,
  useChoiceModel,
  type ChoicePresentationProps,
} from "../checkbox/ChoicePresentation";
import { useRippleRef } from "../ripple";
import { positiveLength, nonnegativeLength } from "../utils/size-length";
import { semanticStatuses, type SemanticStatus } from "../utils/constants";
import { normalizeRateCount, validRateCount } from "./count";
import { useRegisteredIcon } from "../icon/Icon";
import { symbols } from "./symbols";

export type RateColor = string | Record<string, string>;
export type RateIcon = string | ComponentType;
export interface RateCharacterSlotProps {
  index: number;
  value: number;
  active: boolean;
}
export interface RateReadSlotProps {
  value: number | null | undefined;
  text: string;
}
export interface RateExpose {
  focus(): void;
  blur(): void;
}
export type RateInstance = RateExpose;
export interface RateSlots {
  character?: (state: RateCharacterSlotProps) => ReactNode;
  renderRead?: ChoicePresentationProps<number | null>["renderRead"];
}
export interface RateEmits {
  onValueChange?: (value: number | null) => void;
  onChange?: (value: number | null) => void;
  onHoverChange?: (value: number | null) => void;
}
export interface RateProps
  extends
    Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange" | "color">,
    ChoicePresentationProps<number | null>,
    RateSlots,
    RateEmits {
  value?: number | null;
  defaultValue?: number;
  count?: number | string;
  ariaLabel?: string;
  icon?: RateIcon;
  emptyIcon?: RateIcon;
  halfIcon?: RateIcon;
  size?: number | string;
  gap?: number | string;
  color?: RateColor;
  disabledColor?: string;
  emptyColor?: string;
  allowHalf?: boolean;
  grading?: boolean;
  ripple?: boolean;
  status?: SemanticStatus;
  disabled?: boolean;
  readOnly?: boolean;
}
export const rateProps = {
  value: { type: Number, default: undefined },
  defaultValue: { type: Number, default: 0 },
  count: { type: [String, Number], default: 5, validator: validRateCount },
  ariaLabel: String,
  status: { type: String, validator: (value: SemanticStatus) => semanticStatuses.includes(value) },
  color: [String, Object],
  icon: [String, Function, Object],
  halfIcon: [String, Function, Object],
  emptyIcon: [String, Function, Object],
  emptyColor: String,
  disabledColor: String,
  size: [String, Number],
  gap: [String, Number],
  allowHalf: Boolean,
  grading: Boolean,
  ripple: { type: Boolean, default: true },
  clearable: Boolean,
  disabled: { type: Boolean, default: undefined },
  readOnly: { type: Boolean, default: undefined },
  emptyText: String,
  emptyValue: { default: undefined },
  emptyValues: Array,
  readPretty: { type: Boolean, default: undefined },
  editMode: fieldEditModeProp,
  beforeCommit: Function,
  open: { type: Boolean, default: undefined },
  defaultOpen: Boolean,
  popupContainer: popupContainerProp,
} as const;
const base = "mp-rate";
function RateSymbol({
  icon,
  fallback,
}: {
  icon?: RateIcon;
  fallback: keyof typeof symbols;
}) {
  const Registered = useRegisteredIcon(
    typeof icon === "string" ? icon : undefined,
  );
  if (Registered) return createElement(Registered);
  if (
    typeof icon === "function" ||
    (typeof icon === "object" && icon !== null)
  ) {
    const Component = icon;
    return <Component />;
  }
  const key = typeof icon === "string" ? icon : fallback;
  if (!Object.hasOwn(symbols, key)) return null;
  const Glyph = symbols[key as keyof typeof symbols];
  return <Glyph focusable="false" />;
}
type ControlProps = Omit<
  RateProps,
  keyof ChoicePresentationProps<number | null> | "defaultValue"
> &
  Pick<
    RateProps,
    | "aria-label"
    | "aria-labelledby"
    | "aria-describedby"
    | "clearable"
    | "emptyValue"
  > & { readValue: () => number | null };
function RateItem({
  ripple,
  ...attrs
}: HTMLAttributes<HTMLDivElement> & { ripple: boolean }) {
  const ref = useRippleRef<HTMLDivElement>({ disabled: !ripple });
  return <div {...attrs} ref={ref} />;
}
const RateControl = forwardRef<RateInstance, ControlProps>(function RateControl(
  {
    value,
    readValue,
    count: requestedCount = 5,
    ariaLabel,
    color,
    disabledColor,
    emptyColor,
    size,
    gap,
    allowHalf = false,
    grading = false,
    character,
    icon,
    emptyIcon,
    halfIcon,
    status,
    disabled,
    readOnly,
    ripple = true,
    clearable,
    emptyValue,
    onChange,
    onHoverChange,
    className,
    style,
    onKeyDown,
    onMouseLeave,
    onFocus,
    onBlur,
    ...attrs
  },
  ref,
) {
  const [root, setRoot] = useState<HTMLDivElement | null>(null),
    form = useContext(FormFieldContext);
  const { describe } = useFormErrorDescription();
  const rtl = usePortalDirection(root, attrs.dir === "ltr" || attrs.dir === "rtl" ? attrs.dir : undefined) === "rtl";
  useImperativeHandle(
    ref,
    () => ({
      focus() {
        root?.focus();
      },
      blur() {
        root?.blur();
      },
    }),
    [root],
  );
  const [hovered, setHovered] = useState(0),
    preview = useRef(0),
    [animated, setAnimated] = useState(false);
  const locked = Boolean(disabled || readOnly);
  function hover(next: number) {
    if (preview.current === next) return;
    preview.current = next;
    setHovered(next);
    onHoverChange?.(next);
  }
  useLayoutEffect(() => {
    if (locked) hover(0);
  });
  const count = grading ? 5 : normalizeRateCount(requestedCount),
    step = allowHalf ? 0.5 : 1;
  const normalize = (v: number | null | undefined) =>
    Math.min(
      count,
      Math.max(
        0,
        Math.round((v != null && Number.isFinite(v) ? v : 0) / step) * step,
      ),
    );
  const current = normalize(value),
    display = normalize(!locked && hovered ? hovered : current);
  function readScore() {
    return normalize(readValue());
  }
  function propose(next: number, repeatClick = false) {
    if (locked) return;
    const previous = readScore();
    const normalized = normalize(next);
    const result =
      repeatClick && clearable && normalized === previous
        ? typeof emptyValue === "function"
          ? emptyValue()
          : emptyValue === undefined
            ? 0
            : emptyValue
        : normalized;
    if (result === previous) return;
    setAnimated(true);
    onChange?.(result);
    form.notify?.("change");
  }
  function at(index: number, event: ReactMouseEvent<HTMLDivElement>) {
    const node = event.currentTarget,
      rect = node.getBoundingClientRect();
    return allowHalf &&
      (rtl ? rect.right - event.clientX : event.clientX - rect.left) <=
        rect.width / 2
      ? index - 0.5
      : index;
  }
  const thresholds =
    typeof color === "object" && color
      ? Object.keys(color)
          .map(Number)
          .filter(Number.isFinite)
          .sort((a, b) => a - b)
      : [];
  const length = positiveLength(size, ""),
    spacing = nonnegativeLength(gap, "");
  return (
    <div
      role="slider"
      tabIndex={disabled ? undefined : 0}
      aria-valuemin={0}
      aria-valuemax={count}
      aria-valuenow={current}
      aria-disabled={disabled || undefined}
      aria-readonly={readOnly || undefined}
      aria-label={ariaLabel}
      {...attrs}
      ref={setRoot}
      aria-invalid={status === "danger" ? true : attrs["aria-invalid"]}
      aria-describedby={describe(mergeDescription(attrs["aria-describedby"]))}
      aria-labelledby={
        attrs["aria-labelledby"] ??
        (ariaLabel != null ||
        attrs["aria-label"] != null ||
        !form.labelTarget ||
        form.labelTarget !== attrs.id ||
        (attrs.role && attrs.role !== "slider")
          ? undefined
          : form.labelId)
      }
      className={[
        base,
        status && base + "--status-" + status,
        disabled && base + "--disabled",
        readOnly && base + "--readonly",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ fontSize: length || undefined, ...style }}
      onFocus={(e) => {
        onFocus?.(e);
        if (e.target === e.currentTarget) form.notify?.("focus");
      }}
      onBlur={(e) => {
        onBlur?.(e);
        if (e.target !== e.currentTarget) return;
        hover(0);
        form.notify?.("blur");
      }}
      onMouseLeave={(e) => {
        onMouseLeave?.(e);
        if (e.nativeEvent.composedPath().includes(e.currentTarget)) hover(0);
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (
          locked ||
          e.defaultPrevented ||
          e.target !== e.currentTarget ||
          e.altKey ||
          e.ctrlKey ||
          e.metaKey
        )
          return;
        if (e.key === "Home") propose(0);
        else if (e.key === "End") propose(count);
        else if (
          e.key === "ArrowUp" ||
          e.key === (rtl ? "ArrowLeft" : "ArrowRight")
        )
          propose(readScore() + step);
        else if (
          e.key === "ArrowDown" ||
          e.key === (rtl ? "ArrowRight" : "ArrowLeft")
        )
          propose(readScore() - step);
        else return;
        hover(0);
        e.preventDefault();
      }}
    >
      {Array.from({ length: count }, (_, offset) => {
        const index = offset + 1,
          active = index <= display,
          half = allowHalf && index - 0.5 === display;
        const threshold = thresholds.find((key) => index <= key);
        const chosen = disabled
          ? disabledColor
          : typeof color === "string"
            ? color
            : threshold === undefined
              ? undefined
              : color?.[String(threshold)];
        const fallback = grading
          ? !active
            ? "face-meh-fill"
            : display <= 2
              ? "face-frown-fill"
              : display <= 3
                ? "face-meh-fill"
                : "face-smile-fill"
          : active
            ? "star-fill"
            : half
              ? "star-half-full"
              : "star";
        return (
          <RateItem
            ripple={ripple && !locked}
            key={index}
            className={[
              base + "__content",
              (active || half) && !chosen && base + "--primary",
              active && base + "__content-full",
              half && base + "__content-half",
              animated && index <= current && base + "__content-scale",
            ]
              .filter(Boolean)
              .join(" ")}
            style={{
              color:
                active || half ? chosen : disabled ? disabledColor : emptyColor,
              marginInlineEnd: index < count ? spacing || undefined : undefined,
            }}
            onMouseMove={(e) => {
              if (!locked && e.nativeEvent.composedPath().includes(e.currentTarget)) hover(at(index, e));
            }}
            onClick={(e) => {
              if (e.nativeEvent.composedPath().includes(e.currentTarget)) propose(at(index, e), true);
            }}
            onAnimationEnd={(e) => {
              if (e.nativeEvent.composedPath().includes(e.currentTarget)) setAnimated(false);
            }}
          >
            {!grading && character ? (
              character({ index: offset, value: index, active })
            ) : (
              <span
                aria-hidden="true"
                className={"mp-icon " + base + "__content-icon"}
                style={{ fontSize: length || undefined, transform: !grading && half && rtl ? "scaleX(-1)" : undefined }}
              >
                <RateSymbol
                  icon={
                    grading
                      ? undefined
                      : active
                        ? icon
                        : half
                          ? halfIcon || icon
                          : emptyIcon
                  }
                  fallback={fallback}
                />
              </span>
            )}
          </RateItem>
        );
      })}
    </div>
  );
});
const RateComponent = forwardRef<RateInstance, RateProps>(
  function Rate(props, ref) {
    useEffect(() => {
      if (
        isDevelopment &&
        props.count !== undefined &&
        !validRateCount(props.count)
      )
        console.warn(
          "[Rate] count must be greater than zero and at most 1000.",
        );
    }, [props.count]);
    const { control, presentation } = splitPresentation<
      number | null,
      RateProps
    >(props);
    const { value, defaultValue = 0, onChange, onValueChange, ...rest } = control;
    const { settings, controlId } = useFormField(props.id),
      { current, readCurrent, publish } = useChoiceModel<number | null>(
        value,
        defaultValue,
        (next) => onChange?.(next),
        onValueChange,
      );
    useFieldEmptyValues(settings, presentation.emptyValues);
    const inner = useRef<RateInstance>(null);
    const editor = useRef<FieldEditorHandle>(null);
    useImperativeHandle(
      ref,
      () => ({
        focus() {
          if (editor.current) editor.current.focus();
          else inner.current?.focus();
        },
        blur() {
          if (editor.current) editor.current.blur();
          else inner.current?.blur();
        },
      }),
      [],
    );
    const disabled = rest.disabled ?? settings.disabled,
      readOnly = rest.readOnly ?? settings.readOnly,
      status = rest.status ?? settings.status;
    const opts = {
      ...rest,
      ref: inner,
      id: controlId,
      status,
      disabled,
      readOnly,
      clearable: presentation.clearable,
      emptyValue: presentation.emptyValue,
    };
    if (
      !(presentation.readPretty ?? settings.readPretty) &&
      (presentation.editMode ?? settings.editMode ?? "direct") === "direct"
    )
      return <RateControl {...opts} value={current} readValue={readCurrent} onChange={publish} />;
    return (
      <ChoicePresentation
        hostClass="mp-rate"
        editorRef={editor}
        presentation={{
          ...presentation,
          renderRead: presentation.renderRead
            ? (value) =>
                presentation.renderRead!(
                  value,
                  value == null ? "" : String(value),
                )
            : undefined,
        }}
        id={controlId}
        value={current}
        publish={publish}
        clearFallback={defaultValue}
        attrs={{ ...rest, "aria-label": rest.ariaLabel ?? rest["aria-label"] }}
        blocked={Boolean(disabled || readOnly)}
        resetControlOnClose
        renderControl={(draft, update, pending, readDraft) => (
          <RateControl
            {...opts}
            status={rest.status}
            value={draft}
            readValue={readDraft}
            className={undefined}
            style={undefined}
            disabled={pending || disabled}
            onChange={update}
          />
        )}
      />
    );
  },
);

export const Rate = withPropsDefaults<RateProps, RateInstance>(
  RateComponent, rateProps,
);
