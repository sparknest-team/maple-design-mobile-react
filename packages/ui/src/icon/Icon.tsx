"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { hasContent } from "../trigger/has-content";
import {
  createElement,
  createContext,
  forwardRef,
  useContext,
  useImperativeHandle,
  useRef,
  useState,
  type ComponentType,
  type HTMLAttributes,
  type ReactNode,
} from "react";
type Registry = Readonly<Record<string, ComponentType>>;
const RegistryContext = createContext<Registry>({});
export function IconProvider({
  icons,
  children,
}: {
  icons: Registry;
  children?: ReactNode;
}) {
  return (
    <RegistryContext.Provider value={icons}>
      {children}
    </RegistryContext.Provider>
  );
}
export function useRegisteredIcon(name?: string) {
  const icons = useContext(RegistryContext);
  if (!name) return undefined;
  const key =
    "Icon" +
    name
      .split("-")
      .filter(Boolean)
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join("");
  for (const candidate of [key, "M" + key])
    if (Object.hasOwn(icons, candidate)) return icons[candidate];
  return undefined;
}
export type IconInstance = HTMLSpanElement;
export interface IconProps extends HTMLAttributes<HTMLSpanElement> {
  name?: string;
  size?: number | string;
  color?: string;
  rotate?: number;
  spin?: boolean;
  transition?: number | string;
  animationClass?: string;
}
export const iconProps = {
  name: String,
  size: [Number, String],
  color: String,
  rotate: Number,
  spin: Boolean,
  transition: { type: [Number, String], default: 0 },
  animationClass: String,
} as const;
const IconControl = forwardRef<HTMLSpanElement, IconProps>(function Icon(
  {
    name,
    size,
    color,
    rotate,
    spin,
    transition,
    animationClass,
    children,
    className,
    style,
    onClick,
    ...attrs
  },
  ref,
) {
  const root = useRef<HTMLSpanElement | null>(null);
  useImperativeHandle(ref, () => root.current!, []);
  const previous = useRef<{ name?: string; supplied: boolean } | undefined>(undefined);
  const [shown, setShown] = useState(name);
  const [shrinking, setShrinking] = useState(false);
  const [reduce, setReduce] = useState(false);
  const supplied = hasContent(children, { preserveEmptyText: true });
  const duration =
    Number(transition) > 0 && Number.isFinite(Number(transition))
      ? Number(transition)
      : 0;
  useLayoutEffect(() => {
    const media = root.current?.ownerDocument.defaultView?.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    );
    previous.current = undefined;
    let active = true;
    const update = () => {
      if (active) setReduce(media?.matches ?? false);
    };
    update();
    media?.addEventListener?.("change", update);
    return () => {
      active = false;
      media?.removeEventListener?.("change", update);
    };
  }, []);
  useLayoutEffect(() => {
    const old = previous.current;
    previous.current = { name, supplied };
    if (old?.name == null || name === old.name || old.supplied || supplied || reduce || !duration) {
      setShown(name);
      setShrinking(false);
      return;
    }
    setShrinking(true);
    const timer = setTimeout(() => {
      setShown(name);
      setShrinking(false);
    }, duration);
    return () => clearTimeout(timer);
  }, [name, supplied, duration, reduce]);
  const Glyph = useRegisteredIcon(shown);
  return (
    <span
      {...attrs}
      ref={root}
      onClick={onClick && (event => {
        if (event.nativeEvent.composedPath().includes(event.currentTarget)) onClick(event);
      })}
      className={[
        "mp-icon",
        spin && "mp-icon--spin",
        shrinking && (animationClass ?? "mp-icon--shrinking"),
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        fontSize:
          typeof size === "string" &&
          size.trim() !== "" &&
          Number.isFinite(Number(size))
            ? size.trim() + "px"
            : size,
        color,
        rotate: rotate ? rotate + "deg" : undefined,
        transitionDuration: duration ? duration + "ms" : undefined,
        ...style,
      }}
    >
      {supplied ? children : Glyph ? createElement(Glyph) : null}
    </span>
  );
});

export const Icon = withPropsDefaults<IconProps, HTMLSpanElement>(
  IconControl, iconProps,
);
