"use client";
import { Context, subscribe } from "../context/store";
import { transitionTime } from "../_utils/transition-time";

export interface LoadingBarOptions {
  color?: string;
  errorColor?: string;
  height?: number | string;
  top?: number | string;
  finishDelay?: number;
}
export interface LoadingBarProps extends Omit<
  LoadingBarOptions,
  "finishDelay"
> {
  value?: number;
  opacity?: number;
  error?: boolean;
  transitionDuration?: number;
}
export const loadingBarProps = {
  value: { type: Number, default: 0 },
  opacity: { type: Number, default: 0 },
  error: Boolean,
  color: String,
  errorColor: String,
  height: [Number, String],
  top: [Number, String],
  transitionDuration: Number,
} as const;

let defaults: LoadingBarOptions = {};
let node: HTMLDivElement | undefined;
let unsubscribe: (() => void) | undefined;
let value = 0;
let failed = false;
let finishing = false;
let generation = 0;
const timers = new Set<number>();

function size(value: string | number | undefined) {
  if (value == null) return "";
  return String(value).trim() !== "" && Number.isFinite(Number(value))
    ? value + "px"
    : String(value);
}
function applyOptions() {
  if (!node) return;
  node.style.backgroundColor =
    (failed ? defaults.errorColor : defaults.color) ?? "";
  node.style.height = size(defaults.height);
  node.style.top = size(defaults.top);
}
function mount() {
  if (!node) {
    node = document.createElement("div");
    node.style.opacity = "0";
    const bar = node;
    const setLayer = () => {
      bar.style.zIndex = String(Context.zIndex + 10);
    };
    setLayer();
    unsubscribe = subscribe(setLayer);
    document.body.appendChild(bar);
  }
  node.className = failed
    ? "mp-loading-bar mp-loading-bar--error"
    : "mp-loading-bar";
  node.style.width = value + "%";
  applyOptions();
  return node;
}
function cancelTimers() {
  generation++;
  timers.forEach((timer) => window.clearTimeout(timer));
  timers.clear();
  finishing = false;
}
function schedule(task: () => void, delay: number) {
  const version = generation;
  const timer = window.setTimeout(() => {
    if (version === generation && timers.delete(timer)) task();
  }, delay);
  timers.add(timer);
}
function tick() {
  schedule(() => {
    if (!node) return;
    node.style.transitionDuration = "";
    if (value >= 95) return;
    value += value < 70 ? Math.round(5 * Math.random()) : Math.random();
    node.style.width = value + "%";
    tick();
  }, 200);
}
function complete() {
  if (!node) return;
  cancelTimers();
  finishing = true;
  const bar = node;
  value = 100;
  bar.style.width = "100%";
  schedule(
    () => {
      bar.style.opacity = "0";
      schedule(
        () => {
          node = undefined;
          finishing = false;
          unsubscribe?.();
          unsubscribe = undefined;
          bar.remove();
        },
        Math.max(250, transitionTime(bar, "opacity")),
      );
    },
    Math.max(300, transitionTime(bar, "width")),
  );
}
function begin(error: boolean) {
  if (
    typeof window === "undefined" ||
    typeof document === "undefined" ||
    !document.body
  )
    return;
  cancelTimers();
  failed = error;
  const reset = !error || value === 100;
  if (reset) value = 0;
  const bar = mount();
  if (reset) bar.style.transitionDuration = "0ms";
  schedule(() => {
    bar.style.opacity = "1";
  }, 200);
  tick();
  if (error) schedule(complete, 300);
}
export const LoadingBar = {
  start() {
    begin(false);
  },
  error() {
    begin(true);
  },
  finish() {
    if (!node || finishing) return;
    finishing = true;
    const delay = Number(defaults.finishDelay);
    schedule(complete, Number.isFinite(delay) ? Math.max(0, delay) : 0);
  },
  setDefaultOptions(options: LoadingBarOptions) {
    defaults = { ...options };
    applyOptions();
  },
  resetDefaultOptions() {
    defaults = {};
    applyOptions();
  },
};
export type LoadingBarInstance = typeof LoadingBar;
export const _LoadingBarComponent = LoadingBar;
export default LoadingBar;
