import { forwardRef, useId, type ReactNode, type SVGProps } from "react";

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "ref" | "rotate"> {
  size?: number | string;
  rotate?: number;
  spin?: boolean;
  title?: string;
}
export type IconComponent = ReturnType<typeof createIcon>;

export function createIcon(name: string, defaults: SVGProps<SVGSVGElement>, glyph: ReactNode | ((id: string) => ReactNode)) {
  const Icon = forwardRef<SVGSVGElement, IconProps>(function BrandIcon({
    size, color, rotate, spin, title, className, style, children,
    strokeWidth = 4, strokeLinecap = "butt", strokeLinejoin = "miter", ...attrs
  }, ref) {
    const id = useId();
    const fontSize = typeof size === "string" && /^-?(?:\d+|\d*\.\d+)$/.test(size.trim()) ? Number(size) : size;
    return <svg xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden={!title}
      {...defaults} strokeWidth={strokeWidth} strokeLinecap={strokeLinecap} strokeLinejoin={strokeLinejoin}
      {...attrs} ref={ref} className={["mp-svg-icon", spin && "mp-svg-icon--spin", className].filter(Boolean).join(" ")}
      style={{ ...defaults.style, width: "1em", height: "1em", flexShrink: 0, fontSize, color, transform: rotate ? `rotate(${rotate}deg)` : undefined, ...style }}>
      {title && <title>{title}</title>}
      {typeof glyph === "function" ? glyph(id) : glyph}
      {children}
    </svg>;
  });
  Icon.displayName = "Icon" + name.split("-").map(part => part[0].toUpperCase() + part.slice(1)).join("");
  return Icon;
}
