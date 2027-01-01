import { overlayProps } from "../overlay";
export const imageProps = {
  src: String,
  previewSrc: String,
  fallbackSrc: String,
  width: [String, Number],
  height: [String, Number],
  objectFit: { type: String, default: "fill" },
  /** 沿用 CSS object-position，控制图像内容在图片盒内的对齐，默认 50% 50%；不是组件坐标 */
  objectPosition: { type: String, default: "50% 50%" },
  radius: { type: [String, Number], default: 0 },
  alt: String,
  title: String,
  description: String,
  loadDescription: String,
  hideFooter: { type: [Boolean, String], default: false },
  /** 说明区位于图片内部 inner 或外部 outer，默认 inner；不是四边浮层方位 */
  footerPosition: { type: String, default: "inner" },
  footerClass: [String, Array, Object],
  lazy: Boolean,
  imgProps: Object,
  previewedImgProps: Object,
  showLoader: Boolean,
  ripple: Boolean,
  block: { type: Boolean, default: true },
  previewDisabled: Boolean,
  open: { type: Boolean, default: undefined },
  defaultOpen: { type: Boolean, default: false },
  previewProps: Object,
  popupContainer: overlayProps.popupContainer,
  resolveUrl: Function,
  beforeDownload: Function,
};

const positiveScale = (value: number) => Number.isFinite(value) && value > 0;

export const imagePreviewProps = {
  src: String,
  open: { type: Boolean, default: undefined },
  defaultOpen: { type: Boolean, default: false },
  interaction: { type: String, default: "auto" },
  popupContainer: overlayProps.popupContainer,
  lockScroll: { type: Boolean, default: true },
  closable: { type: Boolean, default: true },
  overlayClosable: { type: Boolean, default: true },
  escToClose: { type: Boolean, default: true },
  imagePreventDefault: Boolean,
  defaultScale: { type: Number, default: 1, validator: positiveScale },
  minScale: { type: Number, default: 0.5, validator: positiveScale },
  maxScale: { type: Number, default: 8, validator: positiveScale },
  scaleStep: { type: Number, default: 0.5, validator: positiveScale },
  wheelZoom: { type: Boolean, default: undefined },
  keyboard: { type: Boolean, default: undefined },
  draggable: { type: Boolean, default: true },
  keepDragOffset: Boolean,
  showToolbar: { type: Boolean, default: true },
  actionsLayout: Array,
  previewedImgProps: Object,
  resolveUrl: Function,
  beforeDownload: Function,
};

const { src: _src, ...previewGroupSharedProps } = imagePreviewProps;

void _src;

export const imagePreviewGroupProps = {
  ...previewGroupSharedProps,
  images: Array,
  value: { type: Number, default: undefined },
  defaultValue: { type: Number, default: 0 },
  loop: { type: Boolean, default: false },
};
