"use client";
import { isMobileDevice } from "../_utils/mobile-device";
import {
  Component,
  forwardRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";

export type HoverValue =
  | CSSProperties
  | Record<string, string | number | null | undefined>
  | ((hovering: boolean) => void);
export type HoverHTMLElement = HTMLElement;
export type HoverInstance = InstanceType<typeof Hover>;
export interface HoverProps {
  value: HoverValue;
  device?: "mobile" | "desktop";
  children: (ref: (element: HTMLElement | null) => void) => ReactNode;
}
interface SavedStyle {
  value: string;
  priority: string;
}

function inlineStyles(style: CSSStyleDeclaration) {
  const declarations = new Map<string, SavedStyle>();
  for (const name of Array.from(style)) {
    declarations.set(name, {
      value: style.getPropertyValue(name),
      priority: style.getPropertyPriority(name),
    });
  }
  return declarations;
}

function cssName(key: string) {
  if (key.startsWith("--")) return key;
  return key
    .replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())
    .replace(/^ms-/, "-ms-");
}

// Release owned styles before React applies new host styles, then read the new
// baseline in the layout phase. A hover can span any number of React commits.
class HoverBinding extends Component<HoverProps> {
  private element: HTMLElement | null = null;
  private listening = false;
  private active = false;
  private overrides?: { before: Map<string, SavedStyle>; names: Set<string> };

  private restore() {
    const node = this.element;
    const overrides = this.overrides;
    this.overrides = undefined;
    if (!node || !overrides) return;

    const { before, names } = overrides;
    const current = inlineStyles(node.style);
    const restored = node.ownerDocument.createElement("span").style;
    for (const [name, original] of before) {
      const value = names.has(name) ? original : current.get(name);
      if (value) restored.setProperty(name, value.value, value.priority);
    }
    for (const [name, value] of current) {
      if (!before.has(name) && !names.has(name)) restored.setProperty(name, value.value, value.priority);
    }
    node.style.cssText = restored.cssText;
  }
  private apply() {
    const el = this.element,
      value = this.props.value;
    if (!el || typeof value === "function") return;
    const style = el.style;
    const before = inlineStyles(style);
    for (const [key, val] of Object.entries(value ?? {})) {
      if (val != null) style.setProperty(cssName(key), String(val));
    }
    // CSSOM can expand a shorthand or synthesize one from its longhands.
    const after = inlineStyles(style);
    const names = new Set<string>();
    for (const [name, original] of before) {
      const applied = after.get(name);
      if (applied?.value !== original.value || applied.priority !== original.priority)
        names.add(name);
    }
    for (const name of after.keys()) {
      if (!before.has(name)) names.add(name);
    }
    if (names.size) this.overrides = { before, names };
  }
  private enter = () => {
    if (this.active) return;
    this.active = true;
    if (typeof this.props.value === "function") this.props.value(true);
    else this.apply();
  };
  private leave = () => {
    if (!this.active) return;
    this.active = false;
    if (typeof this.props.value === "function") this.props.value(false);
    else this.restore();
  };
  private detach() {
    this.restore();
    this.element?.removeEventListener("mouseenter", this.enter);
    this.element?.removeEventListener("mouseleave", this.leave);
    const wasActive = this.active;
    this.active = false;
    this.listening = false;
    if (wasActive && typeof this.props.value === "function") this.props.value(false);
  }
  private sync() {
    const el = this.element;
    if (!el) return;
    const mobile = isMobileDevice(el);
    if (
      this.props.device &&
      this.props.device !== (mobile ? "mobile" : "desktop")
    ) {
      if (this.listening) this.detach();
      return;
    }
    if (this.listening) {
      if (this.active) this.apply();
      return;
    }
    el.addEventListener("mouseenter", this.enter);
    el.addEventListener("mouseleave", this.leave);
    this.listening = true;
  }
  private attach = (el: HTMLElement | null) => {
    if (el === this.element) return;
    this.detach();
    this.element = el;
    this.sync();
  };
  getSnapshotBeforeUpdate() {
    this.restore();
    return null;
  }
  componentDidUpdate() {
    this.sync();
  }
  render() {
    return this.props.children(this.attach);
  }
}

export interface HoverOverlayProps extends HTMLAttributes<HTMLSpanElement> {
  hovering?: boolean;
  focusing?: boolean;
}
export type HoverOverlayInstance = HTMLSpanElement;
export const hoverOverlayProps = { hovering: Boolean, focusing: Boolean };
const defaults: Pick<HoverOverlayProps, "hovering" | "focusing"> = {};
function setPropsDefaults(next: typeof defaults) {
  for (const key of ["hovering", "focusing"] as const)
    if (Object.hasOwn(next, key)) defaults[key] = next[key];
}
const BaseHoverOverlay = forwardRef<HTMLSpanElement, HoverOverlayProps>(
  function HoverOverlay(
    {
      hovering = defaults.hovering,
      focusing = defaults.focusing,
      className,
      ...attrs
    },
    ref,
  ) {
    return (
      <span
        aria-hidden="true"
        {...attrs}
        ref={ref}
        className={[
          "mp-hover-overlay",
          hovering && "mp-hover-overlay--hovering",
          focusing && "mp-hover-overlay--focusing",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      />
    );
  },
);
export const HoverOverlay = Object.assign(BaseHoverOverlay, {
  setPropsDefaults,
});
export const Hover = Object.assign(HoverBinding, { Overlay: HoverOverlay });
export function useHoverOverlay() {
  const [hovering, handleHovering] = useState(false);
  return { hovering, handleHovering };
}
