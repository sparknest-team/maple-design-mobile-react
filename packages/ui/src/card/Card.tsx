"use client";
import { useCardOpening } from "./opening";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { inertAttribute } from "../_utils/inert";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { Children, Fragment, createElement, forwardRef, isValidElement, useCallback, useImperativeHandle, useRef, type CSSProperties,
  type HTMLAttributes, type ReactNode } from "react";
import { componentSizes, type ComponentSize } from "../utils/constants";
import { elevationClass } from "@maple-design/shared-react";
import { IconClose } from "@maple-design/icons-react/icon-close";
import { Button } from "../button";
import { Icon } from "../icon";
import { useRippleRef } from "../ripple";
import { Divider } from "../divider";
import { CardAncestors, useFloatingCard } from "./floating";
import { commonDefaults } from "../locale/defaults/common";
import { useI18n } from "../locale/runtime";

export const cardVariants = ["default","outline","tonal"] as const;
export const cardSizes = componentSizes;
export const cardDirections = ["row","column","row-reverse"] as const;
export type CardVariant = (typeof cardVariants)[number];
export type CardSize = ComponentSize;
export type CardHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type CardDirection = (typeof cardDirections)[number];
export type CardFooterAlign = "start" | "center" | "end";
export type CardFit = "fill" | "contain" | "cover" | "none" | "scale-down";
export type CardInstance = HTMLDivElement;
export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: CardVariant; size?: CardSize; direction?: CardDirection; hoverable?: boolean; footerAlign?: CardFooterAlign;
  titleStyle?: CSSProperties; title?: ReactNode; headingLevel?: CardHeadingLevel; subtitle?: ReactNode; description?: ReactNode;
  topDivider?: boolean; bottomDivider?: boolean; flush?: boolean; imageSrc?: string; imageFit?: CardFit;
  imageHeight?: string | number; imageWidth?: string | number; imageAlt?: string; elevation?: boolean | number;
  ripple?: boolean; floating?: boolean; floatingDuration?: number; ariaLabel?: string; ariaLabelledby?: string;
  closeButtonAriaLabel?: string; onFloatingChange?: (value: boolean) => void;
  cover?: ReactNode; header?: ReactNode; titleAction?: ReactNode; footer?: ReactNode; floatingContent?: ReactNode;
  closeButton?: ReactNode | ((close: () => void) => ReactNode);
}
const cardFooterAlignments = ["start", "center", "end"] as const;
export const cardProps = {
  /** 视觉变体 */
  variant: {
    type: String,
    default: 'outline',
    validator: (v: CardVariant) => cardVariants.includes(v),
  },
  /** 内容密度 */
  size: { type: String, validator: (v: CardSize) => cardSizes.includes(v) },
  /** 封面与正文排列 */
  direction: {
    type: String,
    default: 'column',
    validator: (v: CardDirection) => cardDirections.includes(v),
  },
  hoverable: Boolean,
  /** 页脚内容的水平对齐，起止位置随文字方向。 */
  footerAlign: {
    type: String,
    default: 'end',
    validator: (align: CardFooterAlign) => cardFooterAlignments.includes(align),
  },
  titleStyle: Object,
  title: String,
  headingLevel: {
    type: Number,
    validator: (level: number) => Number.isInteger(level) && level >= 1 && level <= 6,
  },
  subtitle: String,
  description: String,
  topDivider: Boolean,
  bottomDivider: Boolean,
  flush: Boolean,
  imageSrc: String,
  imageFit: { type: String, default: 'cover' },
  imageHeight: [String, Number],
  imageWidth: [String, Number],
  imageAlt: String,
  elevation: { type: [Boolean, Number], default: 0 },
  ripple: Boolean,
  floating: Boolean,
  floatingDuration: { type: Number, default: 250, validator: (value: number) => Number.isFinite(value) && value >= 0 },
  ariaLabel: String,
  ariaLabelledby: String,
  closeButtonAriaLabel: String,
} as const;
function hasContent(node: ReactNode): boolean {
  return Children.toArray(node).some(child => isValidElement<{children?: ReactNode}>(child) && child.type === Fragment
    ? hasContent(child.props.children) : typeof child !== "string" || child.trim().length > 0);
}
function length(value?: number | string) {
  return typeof value === "string" && /^[-+]?\d+(?:\.\d+)?$/.test(value) ? value + "px" : value;
}
const CardControl = forwardRef<CardInstance, CardProps>(function Card({
  variant = "outline", size, direction = "column", hoverable, footerAlign = "end", titleStyle, title, headingLevel, subtitle,
  description, topDivider, bottomDivider, flush, imageSrc, imageFit = "cover", imageHeight, imageWidth, imageAlt, elevation = 0,
  ripple, floating = false, floatingDuration = 250, ariaLabel, ariaLabelledby, closeButtonAriaLabel, onFloatingChange, onClick,
  cover, header, titleAction, footer, floatingContent, closeButton, children, className, ...attrs
},ref) {
  const {t} = useI18n(commonDefaults);
  const density = size ?? "md";
  const name = (part:string) => "mp-card__" + part;
  const panel = useRef<HTMLDivElement>(null), holder = useRef<HTMLDivElement>(null), content = useRef<HTMLDivElement>(null);
  const row = direction !== "column";
  const requested = floating && !row;
  const opening = useCardOpening(panel, requested, !!ripple);
  const open = opening.open;
  const duration = Number.isFinite(floatingDuration) && floatingDuration >= 0 ? floatingDuration : 250;
  const transition = opening.focused ? "none" : "opacity " + duration * 2 + "ms";
  const card = useRef<HTMLDivElement>(null);
  const attachRipple = useRippleRef<HTMLDivElement>({ disabled: !ripple || requested });
  const attachCard = useCallback((node: HTMLDivElement | null) => {
    card.current = node;
    attachRipple(node);
  }, [attachRipple]);
  useImperativeHandle(ref, () => card.current!, []);
  const handlers = useRef<Pick<CardProps, "onFloatingChange" | "onClick"> | null>(null);
  useLayoutEffect(() => { handlers.current = {onFloatingChange,onClick}; });
  useLayoutEffect(() => () => { handlers.current = null; }, []);
  const close = useCallback(() => handlers.current?.onFloatingChange?.(false), []);
  const ancestry = useFloatingCard(panel, holder, content, open, duration, close, opening.opener, requested);
  const label = attrs["aria-label"] ?? ariaLabel, labelledBy = attrs["aria-labelledby"] ?? ariaLabelledby;
  const classes = ["mp-card","mp-card--size-" + density,"mp-card--variant-" + variant, row && "mp-card--direction-row",
    direction === "row-reverse" && "mp-card--direction-row-reverse", hoverable && "mp-card--hoverable", flush && "mp-card--flush",
    variant === "default" && elevationClass(elevation === true ? 1 : elevation),className];
  const titleNode = hasContent(title) && createElement(headingLevel ? "h" + headingLevel : "span",{className:name("title-text")},title);
  return <CardAncestors.Provider value={ancestry}><div {...attrs} ref={attachCard} className={classes.filter(Boolean).join(" ")}
    onClick={onClick && (event => {
      if (event.nativeEvent.composedPath().includes(event.currentTarget)) handlers.current?.onClick?.(event);
    })}
    aria-label={!open || attrs.role ? label : undefined} aria-labelledby={!open || attrs.role ? labelledBy : undefined}>
    <div ref={panel} className={name("floater")} role={open ? "group" : undefined} tabIndex={open ? -1 : undefined}
      aria-label={open ? label ?? (header == null && typeof title === "string" ? title : undefined) : undefined}
      aria-labelledby={open ? labelledBy : undefined} style={{background:variant === "outline" && !open ? "transparent" : undefined, width:"100%",height:"100%",overflow:"hidden"}}>
      {cover ?? (imageSrc && <img className={name("image")} src={imageSrc} alt={imageAlt}
        style={{objectFit:imageFit,width:length(imageWidth),height:length(imageHeight)}}/>)}
      <div className={name("container")}>
        {header ?? <>
          {(titleNode || titleAction != null) && <div className={name("title")} style={titleStyle}>{titleNode}
            {titleAction != null && <span className={name("title-action")}>{titleAction}</span>}</div>}
          {hasContent(subtitle) && <div className={name("subtitle")}>{subtitle}</div>}
        </>}
        {hasContent(description) && <div className={name("description")}>{description}</div>}
        {topDivider && <div className={name("divider")}><Divider spacing={0}/></div>}
        {hasContent(children) && <div className={name("content")}>{children}</div>}
        {bottomDivider && <div className={name("divider")}><Divider spacing={0}/></div>}
        {footer != null && <div className={[name("footer"),footerAlign !== "end" && name("footer--" + footerAlign)].filter(Boolean).join(" ")}>{footer}</div>}
        {!row && floatingContent != null && <div ref={content} className={name("floating-content")} onFocus={opening.reveal} {...(!requested && inertAttribute)} aria-hidden={!opening.visible || undefined}
          style={{height:opening.visible ? "auto" : 0,opacity:opening.visible ? 1 : 0, transition}}>{floatingContent}</div>}
      </div>
      {open && <div onFocus={opening.reveal} {...(!requested && inertAttribute)} aria-hidden={!opening.visible || undefined}
        style={{opacity: opening.visible ? 1 : 0, transition}} className={name("floating-buttons") + " mp--box"}>{typeof closeButton === "function" ? closeButton(close) :
        closeButton ?? <Button data-card-cover="" className={name("close-button") + " mp-elevation--6"}
          aria-label={closeButtonAriaLabel ?? t("common.close","Close")} onClick={event => {event.stopPropagation();close();}}>
          <Icon data-card-cover="" className={name("close-button-icon")}><IconClose aria-hidden="true"/></Icon>
        </Button>}</div>}
    </div><div className={name("holder")} ref={holder} style={{width:"auto"}}/>
  </div></CardAncestors.Provider>;
});

export const Card = withPropsDefaults<CardProps, CardInstance>(
  CardControl, cardProps,
);
