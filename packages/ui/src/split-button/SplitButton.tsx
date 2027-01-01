"use client";
import { IconMenuDown } from "@maple-design/icons-react/icon-menu-down";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { forwardRef, useImperativeHandle, useRef, useState, type MouseEventHandler, type ReactNode } from "react";
import { Button, ButtonGroup, buttonGroupProps, type ButtonProps, type ButtonGroupProps, type ButtonInstance } from "../button";
import { Menu, menuProps, type MenuInstance, type MenuProps } from "../menu";
import { breadcrumbDefaults } from "../locale/defaults/breadcrumb";
import { useI18n } from "../locale/runtime";

export type SplitButtonActionProps = ButtonProps;
type MenuOptions = Pick<MenuProps, "open" | "defaultOpen" | "onOpenChange" | "trigger" | "placement" |
  "popupContainer" | "popupMaxHeight" | "popupClass" | "offsetX" | "offsetY" | "hideOnSelect" | "onSelect" | "content">;
export interface SplitButtonProps extends Omit<ButtonGroupProps, "onClick" | "onSelect" | "content" | "vertical" | "stacked">, MenuOptions {
  buttonProps?: SplitButtonActionProps;
  triggerButtonProps?: SplitButtonActionProps;
  onClick?: MouseEventHandler<ButtonInstance>;
  icon?: ReactNode | ((open: boolean) => ReactNode);
}
export type SplitButtonInstance = Pick<MenuInstance, "open" | "close" | "resize">;
export const splitButtonProps = {
  open: menuProps.open, defaultOpen: menuProps.defaultOpen, disabled: Boolean,
  buttonProps: Object, triggerButtonProps: Object, status: buttonGroupProps.status,
  size: buttonGroupProps.size, variant: buttonGroupProps.variant, shape: buttonGroupProps.shape, color: String, textColor: String,
  elevation: buttonGroupProps.elevation, trigger: menuProps.trigger, placement: menuProps.placement,
  popupContainer: menuProps.popupContainer, popupMaxHeight: menuProps.popupMaxHeight,
  popupClass: menuProps.popupClass, offsetX: menuProps.offsetX, offsetY: menuProps.offsetY,
  hideOnSelect: menuProps.hideOnSelect,
} as const;

const SplitButtonControl = forwardRef<SplitButtonInstance, SplitButtonProps>(function SplitButton({
  open, defaultOpen = false, onOpenChange, trigger, placement, popupContainer, popupMaxHeight, popupClass,
  offsetX, offsetY, hideOnSelect, onSelect, content, buttonProps, triggerButtonProps, onClick, icon,
  children, disabled, className, ...group
}, ref) {
  const { t } = useI18n(breadcrumbDefaults);
  const menu = useRef<MenuInstance>(null);
  const [localOpen, setLocalOpen] = useState(defaultOpen);
  const expanded = open ?? localOpen;
  const triggerDisabled = !!(disabled || triggerButtonProps?.disabled);
  useImperativeHandle(ref, () => ({
    open() { menu.current?.open(); },
    close() { menu.current?.close(); },
    resize() { menu.current?.resize(); },
  }), []);
  const triggerLabel = triggerButtonProps?.["aria-label"] ??
    (triggerButtonProps?.["aria-labelledby"] == null ? t("splitButton.moreActions", "More actions") : undefined);
  const actionClick: MouseEventHandler<ButtonInstance> = event => {
    const notify = buttonProps?.onClick as MouseEventHandler<ButtonInstance> | undefined;
    notify?.(event);
    onClick?.(event);
  };
  return <ButtonGroup {...group} disabled={disabled} className={["mp-split-button", className].filter(Boolean).join(" ")}>
    <Button {...buttonProps} disabled={!!(disabled || buttonProps?.disabled)} onClick={actionClick}>{children}</Button>
    <Menu open={expanded} onOpenChange={next => { setLocalOpen(next); onOpenChange?.(next); }}
      ref={menu} disabled={triggerDisabled} trigger={trigger} placement={placement} popupContainer={popupContainer}
      popupMaxHeight={popupMaxHeight} popupClass={popupClass} offsetX={offsetX} offsetY={offsetY}
      hideOnSelect={hideOnSelect} onSelect={onSelect} content={content}>
      <Button {...triggerButtonProps} disabled={triggerDisabled} aria-label={triggerLabel}
        icon={typeof icon === "function" ? icon(expanded) : icon ?? <IconMenuDown aria-hidden="true" />} />
    </Menu>
  </ButtonGroup>;
});

export const SplitButton = withPropsDefaults<SplitButtonProps, SplitButtonInstance>(
  SplitButtonControl, splitButtonProps,
);
