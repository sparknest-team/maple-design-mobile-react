"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";

export type ImagePreviewActionName =
  | "prev"
  | "next"
  | "fullScreen"
  | "rotateLeft"
  | "rotateRight"
  | "originalSize"
  | "zoomOut"
  | "zoomIn"
  | "download"
  | "close";
export interface ImagePreviewActionSlots {
  children?: ReactNode;
}
export interface ImagePreviewActionProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, ImagePreviewActionSlots {}
export type ImagePreviewActionInstance = HTMLButtonElement;
const actionClass = "mp-image-preview-toolbar-action";
const ActionButton = forwardRef<
  ImagePreviewActionInstance,
  ImagePreviewActionProps
>(function ImagePreviewAction(
  { children, className, name, disabled, onMouseDown, ...attrs },
  ref,
) {
  return (
    <button
      type="button"
      {...attrs}
      ref={ref}
      title={name}
      disabled={disabled}
      className={[
        actionClass,
        disabled && actionClass + "--disabled",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label={attrs["aria-label"] ?? name}
      data-image-preview-interactive=""
      onMouseDown={(event) => {
        onMouseDown?.(event);
        event.preventDefault();
      }}
    >
      <span className={actionClass + "__content"}>{children}</span>
    </button>
  );
});

export const ImagePreviewAction = withPropsDefaults<ImagePreviewActionProps, ImagePreviewActionInstance>(
  ActionButton,
  { name: String, disabled: Boolean },
);

interface Action {
  key: ImagePreviewActionName;
  name: string;
  content: ReactNode;
  onClick: () => void;
  disabled?: boolean;
}
export function ImagePreviewToolbar({
  actions,
  layout,
  children,
}: {
  actions: Action[];
  layout: ImagePreviewActionName[];
  children?: ReactNode;
}) {
  const available = new Map(actions.map((action) => [action.key, action]));
  return (
    <div className="mp-image-preview__toolbar" data-image-preview-toolbar="">
      {[...new Set(layout)].map((key) => {
        const action = available.get(key);
        return action ? (
          <ImagePreviewAction
            key={key}
            name={action.name}
            data-image-preview-action={key}
            disabled={action.disabled}
            onClick={action.onClick}
          >
            {action.content}
          </ImagePreviewAction>
        ) : null;
      })}
      {children}
    </div>
  );
}
