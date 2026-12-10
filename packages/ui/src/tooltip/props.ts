import { triggerProps } from "../trigger/props";
import type { TriggerEvent } from "../trigger/contract";

export const tooltipProps = {
  ...triggerProps,
  content: String,
  status: { type: String, default: 'default' },
  size: { type: String, default: 'md' },
  color: String,
  textColor: String,
  trigger: {
    type: [String, Array],
    default: (): TriggerEvent[] => ['hover', 'focus'],
  },
  placement: { type: String, default: 'top' },
  showArrow: { type: Boolean, default: true },
  popupOffset: { type: Number, default: 10 },
  animationName: { type: String, default: undefined },
  autoFitTransformOrigin: { type: Boolean, default: true },
  unmountOnClose: { type: Boolean, default: true },
  hideEmpty: { type: Boolean, default: true },
} as const;
