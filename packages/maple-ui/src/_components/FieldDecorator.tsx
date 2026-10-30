import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { LoadingIndicator } from "./LoadingIndicator";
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
    id: string;
    filled: boolean;
    focused: boolean;
    composing: boolean;
    children: ReactNode;
  };
export function FieldDecorator(props: Props) {
  const root = useRef<HTMLDivElement>(null),
    middle = useRef<HTMLSpanElement>(null);
  const [geometry, setGeometry] = useState<CSSProperties>({});
  useEffect(() => {
    const measure = () => {
      const outer = root.current,
        inner = middle.current;
      if (!outer || !inner || !outer.clientWidth) return;
      const rtl = getComputedStyle(outer).direction === "rtl";
      const next = {
        "--mp-internal-field-content-offset": `${rtl ? outer.clientWidth - inner.offsetLeft - inner.offsetWidth : inner.offsetLeft}px`,
        "--mp-internal-field-content-width": `${inner.offsetWidth}px`,
        "--mp-internal-field-hint-origin": rtl ? "right center" : "left center",
      } as CSSProperties;
      setGeometry((previous) =>
        JSON.stringify(previous) === JSON.stringify(next) ? previous : next,
      );
    };
    measure();
    const resize =
      typeof ResizeObserver === "undefined"
        ? undefined
        : new ResizeObserver(measure);
    if (root.current) resize?.observe(root.current);
    if (middle.current) resize?.observe(middle.current);
    const direction =
      typeof MutationObserver === "undefined"
        ? undefined
        : new MutationObserver(measure);
    direction?.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["dir"],
    });
    window.addEventListener("resize", measure);
    return () => {
      resize?.disconnect();
      direction?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);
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
    <div
      ref={root}
      aria-busy={props.loading || undefined}
      className={[
        n(),
        n(`--size-${props.size}`),
        n(`--variant-${props.variant}`),
        props.disabled && n("--disabled"),
        props.readOnly && n("--readonly"),
        props.error && n("--error"),
        props.focused && n("--focus"),
        hasHint && n("--hint"),
        floating && n("--floating"),
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ ...geometry, ...custom }}
    >
      {props.prefix != null && (
        <span className={n("prefix")}>{props.prefix}</span>
      )}
      <span ref={middle} className={n("middle")}>
        {props.children}
      </span>
      {hasHint && (
        <label htmlFor={props.id} className={n("placeholder")}>
          {props.placeholder}
        </label>
      )}
      {(props.suffix != null ||
        (props.loading && props.loadingMode !== "line")) && (
        <span className={n("suffix")}>
          {props.loading && props.loadingMode !== "line" && (
            <span className={n("loading-icon")}>
              <LoadingIndicator
                type="circle"
                size={{ xs: 12, sm: 14, md: 16, lg: 18, xl: 20 }[props.size]}
                color="currentColor"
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
    </div>
  );
}
