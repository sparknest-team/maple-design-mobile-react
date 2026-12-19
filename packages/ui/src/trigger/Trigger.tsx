"use client";
import { popupClassName } from "../trigger/class-value";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { triggerProps } from "./props";
import { forwardRef, type ReactNode, type HTMLAttributes } from "react";
import { AnchoredPopup, type AnchoredPopupProps, type PopupInstance } from "./AnchoredPopup";
import { hasContent } from "./has-content";

export type { TriggerReferenceSlotProps } from "./AnchoredPopup";
export type TriggerReferenceAttrs = HTMLAttributes<HTMLElement>;
export type TriggerInstance = PopupInstance;
export interface TriggerProps extends AnchoredPopupProps {
  content?: ReactNode;
}

export type TriggerSlots = Pick<TriggerProps, "children" | "renderReference" | "content">;

interface InternalTriggerProps extends TriggerProps {
  fitPopupHeight?: string;
  onEscape?: () => void;
  readUncontrolledOpen?: () => boolean;
  getReferenceSemantics?: (shown: boolean) => HTMLAttributes<HTMLElement>;
}
const TriggerControl = forwardRef<TriggerInstance, InternalTriggerProps>(function Trigger({
  getReferenceSemantics, content, contentStyle, contentClass, trigger = "hover", unmountOnClose = true, showArrow = false,
  popupOffset = 0, autoFitTransformOrigin = false, animationName = "trigger-fade", ...props
}, ref) {
  return <AnchoredPopup trigger={trigger} unmountOnClose={unmountOnClose} showArrow={showArrow} popupOffset={popupOffset}
    animationName={animationName} autoFitTransformOrigin={autoFitTransformOrigin} {...props} ref={ref} baseClass="mp-trigger"
    hasContent={!props.hideEmpty || hasContent(content)}
    semanticAttrs={(_id, shown) => getReferenceSemantics?.(shown) ?? {}}
    renderPanel={() => <div className={["mp-trigger__content", popupClassName(contentClass)].filter(Boolean).join(" ")}
      style={contentStyle}>{content}</div>} />;
});

export const InternalTrigger = withPropsDefaults<InternalTriggerProps, TriggerInstance>(TriggerControl, triggerProps);
export const Trigger: ReturnType<typeof withPropsDefaults<TriggerProps, TriggerInstance>> = InternalTrigger;
