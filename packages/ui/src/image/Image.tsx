"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { imageProps } from "./props";
import { forwardRef, useContext, useState } from "react";
import {
  ImageThumbnail,
  type ImageInstance,
  type ImageSlots,
  type ThumbnailProps,
} from "./ImageThumbnail";
import { ImagePreview, type ImagePreviewProps } from "./ImagePreview";
import { ImageGroupContext } from "./group-state";
export interface ImageProps
  extends
    Omit<ThumbnailProps, "onPreviewRequest" | "previewContent">,
    Pick<ImageSlots, "previewActions">,
    Pick<
      ImagePreviewProps,
      | "open"
      | "defaultOpen"
      | "onOpenChange"
      | "popupContainer"
      | "previewedImgProps"
    > {
  previewProps?: Partial<ImagePreviewProps>;
}
const ImageBase = forwardRef<ImageInstance, ImageProps>(function Image(
  {
    open,
    defaultOpen = false,
    onOpenChange,
    previewProps,
    previewedImgProps,
    popupContainer,
    previewActions,
    ...thumbnail
  },
  ref,
) {
  const group = useContext(ImageGroupContext);
  const [local, setLocal] = useState(defaultOpen);
  const shown = open ?? local;
  function request(value: boolean) {
    if (value === shown) return;
    if (open === undefined) setLocal(value);
    onOpenChange?.(value);
  }
  const url = thumbnail.previewSrc || thumbnail.src;
  return (
    <ImageThumbnail
      {...thumbnail}
      ref={ref}
      onPreviewRequest={() => request(true)}
      previewContent={
        !group && !thumbnail.previewDisabled && url ? (
          <ImagePreview
            {...previewProps}
            src={url}
            open={shown}
            onOpenChange={(value) => {
              request(value);
              previewProps?.onOpenChange?.(value);
            }}
            popupContainer={popupContainer ?? previewProps?.popupContainer}
            previewedImgProps={previewedImgProps}
            actions={previewActions ?? previewProps?.actions}
          />
        ) : null
      }
    />
  );
});

export const Image = withPropsDefaults<ImageProps, ImageInstance>(
  ImageBase,
  imageProps,
);
