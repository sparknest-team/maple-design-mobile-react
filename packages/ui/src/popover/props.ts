import { triggerProps } from "../trigger/props";

export const popoverProps = {
  ...triggerProps,
  title: String,
  content: String,
  trigger: { type: [String, Array], default: 'click' },
  placement: { type: String, default: 'bottom' },
  showArrow: { type: Boolean, default: true },
  popupOffset: { type: Number, default: 10 },
  animationName: { type: String, default: undefined },
  autoFitTransformOrigin: { type: Boolean, default: true },
  unmountOnClose: { type: Boolean, default: false },
  closeOnClickReference: { type: Boolean, default: true },
} as const;
