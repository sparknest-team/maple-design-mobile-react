"use client";
import type { Ref } from "react";
import { Trigger, type TriggerInstance, type TriggerProps } from "../../trigger";

type HostTriggerKey = "open" | "defaultOpen" | "disabled" | "onOpenChange";
export type CascaderTriggerOptions = Omit<TriggerProps, HostTriggerKey | "children" | "content"> &
  Partial<Record<HostTriggerKey, never>>;

export interface CascaderMenuPresentationProps extends Pick<TriggerProps, "children" | "content"> {
  triggerRef?: Ref<TriggerInstance>;
  controller: {
    props: {
      openTriggerTarget?: "field" | "icon";
      triggerProps?: Partial<TriggerProps>;
      popupContainer?: TriggerProps["popupContainer"];
      autoFitPopupWidth?: boolean;
      unmountOnClose?: boolean;
      filterable?: boolean | object;
      creatable?: boolean;
    };
    computedOpen: boolean;
    mergedDisabled?: boolean;
    mergedReadonly?: boolean;
    handleOpenChange: (open: boolean) => void;
  };
}

export function MenuPresentation({ controller, children, content, triggerRef }: CascaderMenuPresentationProps) {
  const { props, computedOpen, mergedDisabled, mergedReadonly, handleOpenChange } = controller;
  const disabled = Boolean(mergedDisabled || mergedReadonly);
  return (
    <Trigger
      ref={triggerRef}
      placement="bottom-start"
      popupOffset={4}
      autoFitTransformOrigin
      preventFocus
      autoFitPopupWidth={props.autoFitPopupWidth ?? true}
      closeOnClickReference={!(props.filterable || props.creatable)}
      unmountOnClose={props.unmountOnClose ?? false}
      {...props.triggerProps}
      trigger={props.openTriggerTarget === "icon" ? "click" : props.triggerProps?.trigger ?? "click"}
      open={!disabled && computedOpen}
      defaultOpen={undefined}
      onOpenChange={handleOpenChange}
      disabled={disabled}
      popupContainer={props.popupContainer ?? props.triggerProps?.popupContainer}
      content={content}
    >
      {children}
    </Trigger>
  );
}
