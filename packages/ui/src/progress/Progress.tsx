"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { forwardRef, useId, useRef, type HTMLAttributes, type ReactNode } from "react";
import { semanticStatuses, type SemanticStatus } from "../utils/constants";

import { normalizePercent } from "./percent";
import { resolveProgressSize, positiveLength, type ProgressSize } from "./size";
import { useCircleSize } from "./useCircleSize";

export type { ProgressSize } from "./size";
export type ProgressMode = "line" | "circle";
export type ProgressStatus = SemanticStatus;
export type ProgressColor = string | Record<string, string>;
type ProgressText = ReactNode | ((scope: { percent: number }) => ReactNode);
export interface ProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, "color" | "children"> {
  mode?: ProgressMode;
  size?: ProgressSize;
  percent?: number | string;
  steps?: number;
  animation?: boolean;
  strokeWidth?: number | string;
  color?: ProgressColor;
  trackColor?: string;
  bufferColor?: ProgressColor;
  showText?: boolean;
  textClass?: string;
  status?: ProgressStatus;
  indeterminate?: boolean;
  track?: boolean;
  rotate?: number;
  text?: ProgressText;
  children?: ProgressText;
}
export type ProgressInstance = HTMLDivElement;
export const progressProps = {
  mode: {type: String, default: "line", validator: (v: unknown) => v === "line" || v === "circle"},
  size: [Number, String], percent: {type: [Number, String], default: 0}, steps: {type: Number, default: 0},
  animation: {type: Boolean, default: false}, strokeWidth: [Number, String], color: [String, Object],
  trackColor: String, bufferColor: [String, Object], showText: {type: Boolean, default: true}, textClass: String,
  status: {type: String, default: "default", validator: (v: unknown) => semanticStatuses.includes(v as ProgressStatus)},
  indeterminate: {type: Boolean, default: false}, track: {type: Boolean, default: true}, rotate: {type: Number, default: 0},
} as const;
function background(color?: ProgressColor) {
  if (!color || typeof color === "string") return color;
  return "linear-gradient(to right, " + Object.entries(color).map(([at, value]) => value + " " + at).join(", ") + ")";
}
const base = "mp-progress";
const element = (name: string) => base + "__" + name;
const ProgressControl = forwardRef<ProgressInstance, ProgressProps>(function Progress({
  mode = "line", size, percent = 0, steps = 0, animation = false, strokeWidth, color, trackColor, bufferColor,
  showText = true, textClass, status = "default", indeterminate = false, track = true, rotate = 0,
  text, children, className, ...attrs
}, ref) {
  const value = normalizePercent(percent);
  const state = status === "default" && !indeterminate && value === 100 ? "success" : status;
  const dimensions = resolveProgressSize(size ?? "md", mode);
  const stroke = positiveLength(strokeWidth, dimensions.stroke);
  const count = mode === "line" && !indeterminate && Number.isFinite(steps) ? Math.min(1000, Math.max(0, Math.floor(steps))) : 0;
  const active = Math.ceil(value * count / 100);
  const host = useRef<HTMLDivElement>(null);
  const { diameter, thickness } = useCircleSize(host, mode, dimensions.diameter, stroke);
  const radius = (diameter - thickness) / 2;
  const perimeter = 2 * Math.PI * radius;
  const circle = {cx: diameter / 2, cy: diameter / 2, r: radius, fill: "none", strokeWidth: thickness};
  const gradientId = element("gradient-") + useId();
  const terminal = state === "success" || state === "danger";
  const content = text ?? children;
  const renderLabel = (fallbackText: ReactNode) => typeof content === "function" ? content({percent: value}) : content ?? fallbackText;
  const fallback = indeterminate ? "…" : value + "%";
  const trackFill = track ? trackColor : "transparent";
  const classes = [base, base + "--mode-" + mode, base + "--" + mode, base + "--size-" + dimensions.preset, base + "--" + dimensions.preset,
    base + "--status-" + state, base + "--" + state,
    count > 0 && base + "--steps", indeterminate && base + "--indeterminate", className].filter(Boolean).join(" ");
  const textClasses = [element("text"), mode === "circle" && element("circle-text"), textClass].filter(Boolean).join(" ");
  return <div ref={ref} role="progressbar" aria-valuemin={0} aria-valuemax={100}
    aria-valuenow={indeterminate ? undefined : value} aria-busy={indeterminate || undefined} {...attrs} className={classes}>
    {mode === "line" ? <div className={element("line")}>
      {count > 0 ? <div className={element("steps")} style={{height: stroke}}>
        {Array.from({length: count}, (_, index) => <div key={index} className={element("step") + (index < active ? " " + element("step--active") : "")}
          style={{background: index < active ? background(color) : trackFill}}/>)}
      </div> : <div className={element("track")} style={{height: stroke, background: trackFill}}>
        {track && bufferColor && <div className={element("buffer")} style={{background: background(bufferColor)}}/>}
        {indeterminate ? <div className={element("indeterminate")}><div style={{background: background(color)}}/><div style={{background: background(color)}}/></div>
          : <div className={element("bar") + (animation ? " " + element("bar--animated") : "")} style={{width: value + "%", background: background(color)}}/>}
      </div>}
      {showText && <span className={textClasses}>{renderLabel(fallback)}</span>}
    </div> : <div ref={host} className={element("circle")} style={{width: dimensions.diameter, aspectRatio: "1"}}>
      <svg className={element("svg")} viewBox={`0 0 ${diameter} ${diameter}`} aria-hidden="true">
        {typeof color === "object" && color && <defs><linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          {Object.entries(color).map(([offset, stopColor]) => <stop key={offset} offset={offset} stopColor={stopColor}/>)}
        </linearGradient></defs>}
        {track && <circle {...circle} className={element("circle-track")} style={{stroke: trackColor}}/>}
        <circle {...circle} className={element("circle-bar")} strokeDasharray={perimeter}
          strokeDashoffset={perimeter * (1 - (indeterminate ? 25 : value) / 100)}
          style={{stroke: typeof color === "object" ? "url(#" + gradientId + ")" : color, transform: "rotate(" + ((Number.isFinite(rotate) ? rotate : 0) - 90) + "deg)"}}/>
      </svg>
      {showText && (dimensions.preset !== "xs" || terminal) && <span className={textClasses}>{renderLabel(!indeterminate && terminal
        ? <svg className={element("status-icon")} viewBox="0 0 24 24" aria-hidden="true"><path d={state === "success" ? "m5 12 4 4L19 6" : "M12 4v11m0 3v2"}/></svg> : fallback)}</span>}
    </div>}
  </div>;
});

export const Progress = withPropsDefaults<ProgressProps, ProgressInstance>(
  ProgressControl, progressProps,
);
