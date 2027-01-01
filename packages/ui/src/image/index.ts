export {
  ImagePreview,
  type ImagePreviewImageSlotProps,
  type ImagePreviewSlots,
  type ImagePreviewProps,
  type ImagePreviewInstance,
} from "./ImagePreview";
export {
  ImagePreviewAction,
  type ImagePreviewActionName,
  type ImagePreviewActionProps,
  type ImagePreviewActionSlots,
  type ImagePreviewActionInstance,
} from "./ImagePreviewToolbar";
import { Image as Thumbnail } from "./Image";
import { ImagePreview } from "./ImagePreview";
import { ImagePreviewGroup } from "./ImagePreviewGroup";
import { previewImage } from "./preview-api";
export {
  previewImage,
  imagePreview,
  ImagePreviewFn,
  type ImagePreviewOptions,
  type ImagePreviewUserOptions,
  type ImagePreviewExpose,
} from "./preview-api";
export const Image = Object.assign(Thumbnail, {
  Preview: ImagePreview,
  PreviewGroup: ImagePreviewGroup,
  preview: previewImage,
});
export {
  Image as default,
  Image as _ImageComponent,
  ImagePreview as _ImagePreviewComponent,
  ImagePreviewGroup as _ImagePreviewGroupComponent,
};
export { ImagePreviewAction as _ImagePreviewActionComponent } from "./ImagePreviewToolbar";
export {
  ImagePreviewGroup,
  type ImagePreviewGroupSlots,
  type ImagePreviewGroupProps,
  type ImagePreviewGroupInstance,
} from "./ImagePreviewGroup";
export type { ImageProps } from "./Image";
export type {
  ImageInstance,
  ImageSlots,
} from "./ImageThumbnail";
export { imageProps, imagePreviewProps, imagePreviewGroupProps } from "./props";
