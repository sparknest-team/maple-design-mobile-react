"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { forwardRef, useEffect, useId, useImperativeHandle, useRef, useState, type ComponentType,
  type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { positiveLength } from "../progress/size";
import type { ComponentSize } from "../utils/constants";

export type ProgressGroupMode = "line" | "circle";
export type ProgressGroupOrientation = "horizontal" | "vertical";
export interface ProgressGroupItem {
  label?: string;
  value?: number;
  color?: string;
  icon?: ComponentType<{className?: string; style?: CSSProperties}>;
  slot?: string;
  class?: string;
  tip?: string;
}
type NormalizedItem = ProgressGroupItem & {value: number; percent: number; color: string};
type VisibleSegment = NormalizedItem & {displayPercent: number; offset: number};
interface ItemScope<T = NormalizedItem> {
  item: T;
  index: number;
  percent: number;
}
type ItemRenderer = (scope: ItemScope) => ReactNode;
export interface ProgressGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  ariaLabel?: string;
  mode?: ProgressGroupMode;
  items?: readonly ProgressGroupItem[];
  max?: number;
  showText?: boolean;
  size?: ComponentSize;
  circleSize?: number | string;
  strokeWidth?: number;
  tooltip?: boolean;
  orientation?: ProgressGroupOrientation;
  renderText?: (scope: {percent: number; value: number; max: number}) => ReactNode;
  renderTooltip?: (scope: ItemScope<VisibleSegment>) => ReactNode;
  slots?: Readonly<Record<string, ItemRenderer | undefined>>;
}
export type ProgressGroupInstance = HTMLDivElement;
export const progressGroupProps = {
  ariaLabel: String, mode: {type: String, default: "line"}, items: {type: Array, default: (): ProgressGroupItem[] => []},
  max: {type: Number, default: 100}, showText: {type: Boolean, default: false}, size: {type: String, default: "md"},
  color: String, circleSize: {type: [Number, String], default: 120}, strokeWidth: {type: Number, default: 8},
  tooltip: {type: Boolean, default: true}, orientation: {type: String, default: "horizontal"},
} as const;
const base = "mp-progress-group";
const element = (name: string) => base + "__" + name;

const ProgressGroupControl = forwardRef<ProgressGroupInstance, ProgressGroupProps>(function ProgressGroup({
  ariaLabel, mode = "line", items = [], max = 100, showText = false, size = "md", color, circleSize = 120,
  strokeWidth = 8, tooltip = true, orientation = "horizontal", renderText, renderTooltip, slots = {}, className, onKeyDown, ...attrs
}, ref) {
  const root = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => root.current!, []);
  const [hover, setHover] = useState(-1);
  const [focus, setFocus] = useState(-1);
  const [dismissed, setDismissed] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const tooltipId = element("tooltip-") + useId();
  const activeIndex = hover >= 0 ? hover : focus;
  function cancelLeave() {
    clearTimeout(timeout.current);
    timeout.current = undefined;
  }
  function scheduleLeave() {
    cancelLeave();
    const handle = setTimeout(() => {
      if (timeout.current !== handle) return;
      timeout.current = undefined;
      setHover(-1);
    }, 250);
    timeout.current = handle;
  }
  useLayoutEffect(() => () => {
    cancelLeave();
    setHover(-1);
    setFocus(-1);
    setDismissed(false);
  }, [mode]);
  useEffect(() => {
    if (!tooltip) {
      cancelLeave();
      setHover(-1);
    }
  }, [tooltip]);
  useEffect(() => {
    const doc = root.current?.ownerDocument;
    if (!tooltip || activeIndex < 0 || !doc) return;
    const dismiss = (event: KeyboardEvent) => { if (event.key === "Escape") setDismissed(true); };
    doc.addEventListener("keydown", dismiss);
    return () => doc.removeEventListener("keydown", dismiss);
  }, [activeIndex, tooltip]);
  const limit = Number.isFinite(max) && max > 0 ? max : 100;
  let total = 0;
  const normalizedItems = items.map(item => {
    const value = Number.isFinite(item.value) ? Math.min(limit, Math.max(0, item.value ?? 0)) : 0;
    const percent = value / limit * 100;
    total += value;
    return {...item, value, color: item.color || color || "var(--mp-sys-color-content-brand)", percent};
  });
  let filled = 0;
  const segments = normalizedItems.map(item => {
    const offset = filled;
    const displayPercent = Math.min(item.percent, Math.max(100 - offset, 0));
    filled += displayPercent;
    return {...item, displayPercent, offset};
  });
  const percent = Math.min(100, Math.round(total / limit * 100));
  const active = segments[activeIndex];
  const vertical = mode === "line" && orientation === "vertical";
  const thickness = Math.min(48, Math.max(1, Number(strokeWidth) || 8));
  const circle = {cx:50, cy:50, r:50 - thickness / 2, fill:"none", pathLength:100, strokeWidth:thickness};
  type Segment = (typeof segments)[number];
  function arc(item: Segment) {
    return {...circle, stroke:item.color, strokeDasharray:item.displayPercent + " " + (100 - item.displayPercent),
      strokeDashoffset:-item.offset, transform:"rotate(-90 50 50)"};
  }
  function accessible(item: Segment, index: number) {
    return {role:"progressbar", "aria-valuemin":0, "aria-valuemax":limit, "aria-valuenow":item.value,
      "aria-label":item.label, tabIndex:tooltip && item.displayPercent > 0 ? 0 : undefined,
      "aria-describedby":tooltip && !dismissed && activeIndex === index ? tooltipId : undefined,
      onFocus:() => {setFocus(index); setDismissed(false);}, onBlur:() => setFocus(-1),
      onMouseEnter:() => {cancelLeave(); setHover(index); setDismissed(false);}, onMouseLeave:scheduleLeave};
  }
  const length = vertical ? "height" : "width";
  const start = vertical ? "top" : "insetInlineStart";
  const summary = renderText ? renderText({percent, value:total, max:limit}) : percent + "%";
  const tip = tooltip && !dismissed && active && <span id={tooltipId} role="tooltip"
    className={[element("tooltip"), mode === "circle" && element("circle-tooltip")].filter(Boolean).join(" ")}
    style={mode === "line" ? {[start]:active.offset + active.displayPercent / 2 + "%"} : undefined}
    onMouseEnter={cancelLeave} onMouseLeave={scheduleLeave}>
    {renderTooltip ? renderTooltip({item:active, index:activeIndex, percent:active.percent}) :
      active.tip || (active.label ? active.label + ": " : "") + active.value + " (" + Math.round(active.percent) + "%)"}
  </span>;
  const resolvedOrientation = vertical ? "vertical" : "horizontal";
  const classes = [base, base + "--mode-" + mode, base + "--" + mode, base + "--orientation-" + resolvedOrientation, base + "--" + resolvedOrientation, base + "--size-" + size, base + "--" + size, className];
  return <div ref={root} role="group" aria-label={ariaLabel} {...attrs} onKeyDown={event => {
      if (event.key === "Escape") setDismissed(true);
      onKeyDown?.(event);
    }} className={classes.filter(Boolean).join(" ")}
    data-orientation={mode === "line" ? orientation : undefined}>
    {mode === "line" ? <>
      {(showText || renderText) && <div className={element("status")} style={{"--mp-progress-group-percent":percent + "%"} as CSSProperties}>{summary}</div>}
      <div className={element("track-wrap")}><div className={element("track")}>
        {segments.map((item,index) => <div key={index} {...accessible(item,index)} className={element("segment")}
          style={{[length]:item.displayPercent + "%",backgroundColor:item.color}}/>)}
      </div>{active && <span className={element("active-segment")} style={{[start]:active.offset + "%",[length]:active.displayPercent + "%",backgroundColor:active.color}}/>}{tip}</div>
    </> : <div className={element("circle")} style={{width:positiveLength(circleSize,"120px"),aspectRatio:"1"}}>
      <svg className={element("circle-svg")} viewBox="0 0 100 100"><circle {...circle} className={element("circle-track")} aria-hidden="true"/>
        {segments.map((item,index) => <circle key={index} {...accessible(item,index)} {...arc(item)} className={element("circle-segment")}/>)}
        {active && <circle {...arc(active)} strokeWidth={thickness + 2} className={element("circle-active-segment")} aria-hidden="true"/>}
      </svg>
      {(showText || renderText) && <div className={element("circle-status")}>{summary}</div>}{tip}
    </div>}
    {(slots.item || normalizedItems.some(item => item.label || item.icon || item.slot)) && <ul className={element("legend")}>
      {normalizedItems.map((item,index) => {
        const name = item.slot || "item";
        const scope = {item,index,percent:item.percent};
        const Icon = item.icon;
        const whole = slots[name], leading = slots[name + "-leading"], label = slots[name + "-label"], trailing = slots[name + "-trailing"];
        return <li key={index} className={[element("item"),item.class].filter(Boolean).join(" ")}>
          {whole ? whole(scope) : <>
            {leading ? leading(scope) : Icon ? <Icon className={element("icon")} style={{color:item.color}}/> : <span className={element("dot")} style={{backgroundColor:item.color}}/>}
            <span className={element("label")}>{label ? label(scope) : item.label}</span>
            <span className={element("value")}>{trailing ? trailing(scope) : Math.round(item.percent) + "%"}</span>
          </>}
        </li>;
      })}
    </ul>}
  </div>;
});

export const ProgressGroup = withPropsDefaults<ProgressGroupProps, ProgressGroupInstance>(
  ProgressGroupControl, progressGroupProps,
);
