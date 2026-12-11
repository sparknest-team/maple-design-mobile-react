import {
  useEffect,
  useImperativeHandle,
  type HTMLAttributes,
  type Ref,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { LoadingIndicator } from "./LoadingIndicator";
import { observeAnchorDirection } from "../trigger/anchor-direction";
import type { InputProps } from "../input/props";
type Props = Required<
  Pick<InputProps, "size" | "variant" | "disabled" | "readOnly" | "hint">
> &
  Pick<
    InputProps,
    | "placeholder"
    | "line"
    | "prefix"
    | "suffix"
    | "error"
    | "loading"
    | "loadingMode"
    | "textColor"
    | "focusColor"
    | "blurColor"
  > & {
    className?: string;
    id?: string;
    tag?: "div" | "span";
    rootAttrs?: HTMLAttributes<HTMLElement>;
    rootRef?: Ref<HTMLElement>;
    hintCenter?: boolean;
    decorativeHint?: boolean;
    clearButton?: ReactNode;
    loadingIcon?: ReactNode;
    filled: boolean;
    focused: boolean;
    composing: boolean;
    children: ReactNode;
  };
export function FieldDecorator(props: Props) {
  const root = useRef<HTMLDivElement>(null),
    middle = useRef<HTMLSpanElement>(null);
  const Tag = props.tag ?? "div";
  useImperativeHandle(props.rootRef, () => root.current!);
  const [geometry, setGeometry] = useState<CSSProperties>({});
  useEffect(() => {
    const host = root.current;
    const view = host?.ownerDocument.defaultView;
    if (!host || !view) return;
    const inner = middle.current;
    if (!inner) return;
    let active = true;
    let frame: number | undefined;
    const measure = () => {
      frame = undefined;
      if (!active || root.current !== host || middle.current !== inner) return;
      const width = host.clientWidth;
      if (!width) return;
      const rtl = view.getComputedStyle(host).direction === "rtl";
      const left = inner.offsetLeft;
      const contentWidth = inner.offsetWidth;
      if (!active || root.current !== host || middle.current !== inner) return;
      const next = {
        "--mp-internal-field-content-offset": `${rtl ? width - left - contentWidth : left}px`,
        "--mp-internal-field-content-width": `${contentWidth}px`,
        "--mp-internal-field-hint-origin": rtl ? "right center" : "left center",
      } as CSSProperties;
      setGeometry((previous) =>
        JSON.stringify(previous) === JSON.stringify(next) ? previous : next,
      );
    };
    const schedule = () => {
      if (!active || frame !== undefined) return;
      if (view.requestAnimationFrame)
        frame = view.requestAnimationFrame(measure);
      else measure();
    };
    measure();
    const resize =
      typeof view.ResizeObserver === "undefined"
        ? undefined
        : new view.ResizeObserver(schedule);
    if (root.current) resize?.observe(root.current);
    if (middle.current) resize?.observe(middle.current);
    const stopDirection = observeAnchorDirection(host, undefined, schedule, true);
    view.addEventListener("resize", schedule);
    return () => {
      active = false;
      if (frame !== undefined) view.cancelAnimationFrame(frame);
      resize?.disconnect();
      stopDirection?.();
      view.removeEventListener("resize", schedule);
    };
  }, [Tag]);
  const n = (part = "") =>
    `mp-field-decorator${part ? (part.startsWith("--") ? part : `__${part}`) : ""}`;
  const hasHint = props.hint && !!props.placeholder;
  const floating =
    hasHint && (props.focused || props.composing || props.filled);
  const custom = {
    "--mp-field-custom-text": props.textColor,
    "--mp-field-custom-focus": props.focusColor,
    "--mp-field-custom-blur": props.blurColor,
  } as CSSProperties;
  const border = (state: boolean) => {
    const className = n(state ? "border-state" : "border");
    return props.variant === "outline" && hasHint ? (
      <fieldset
        key={className}
        className={`${className} ${n("border--notched")}`}
        aria-hidden="true"
      >
        <legend
          className={`${n("legend")} ${floating ? n("legend--open") : ""}`}
        >
          <span>{props.placeholder}</span>
        </legend>
      </fieldset>
    ) : (
      <span key={className} className={className} aria-hidden="true" />
    );
  };
  return (
    <Tag
      {...props.rootAttrs}
      ref={root}
      aria-busy={props.loading || props.rootAttrs?.["aria-busy"]}
      className={[
        n(),
        props.className,
        n(`--size-${props.size}`),
        n(`--variant-${props.variant}`),
        props.disabled && n("--disabled"),
        props.readOnly && n("--readonly"),
        props.error && n("--error"),
        props.focused && n("--focus"),
        hasHint && n("--hint"),
        props.hintCenter === false && n("--multiline"),
        floating && n("--floating"),
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ ...geometry, ...custom, ...props.rootAttrs?.style }}
    >
      {props.prefix != null && (
        <span className={n("prefix")}>{props.prefix}</span>
      )}
      <span ref={middle} className={n("middle")}>
        {props.children}
      </span>
      {hasHint && (props.decorativeHint ? (
        <span className={n("placeholder")} aria-hidden="true">
          {props.placeholder}
        </span>
      ) : (
        <label htmlFor={props.id} className={n("placeholder")}>
          {props.placeholder}
        </label>
      ))}
      {(props.clearButton != null ||
        props.suffix != null ||
        (props.loading && props.loadingMode !== "line")) && (
        <span className={n("suffix")}>
          {props.clearButton}
          {props.loading && props.loadingMode !== "line" && (
            <span className={n("loading-icon")} aria-hidden="true">
              <LoadingIndicator
                size={{ xs: 12, sm: 14, md: 16, lg: 18, xl: 20 }[props.size]}
                icon={props.loadingIcon}
              />
            </span>
          )}
          {props.suffix}
        </span>
      )}
      {props.loading && props.loadingMode === "line" && (
        <span className={n("loading-line")} aria-hidden="true">
          <span />
        </span>
      )}
      {props.line !== false && [border(false), border(true)]}
    </Tag>
  );
}
