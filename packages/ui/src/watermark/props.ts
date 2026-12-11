export const watermarkProps = {
  content: [String, Array],
  image: String,
  width: Number,
  height: Number,
  gap: {
    type: Array,
    default: (): [number, number] => [90, 90],
  },
  offset: Array,
  rotate: {
    type: Number,
    default: -22,
  },
  font: Object,
  zIndex: {
    type: Number,
    default: 6,
  },
  alpha: {
    type: Number,
    default: 1,
    validator: (value: number) => value >= 0 && value <= 1,
  },
  antiTamper: {
    type: Boolean,
    default: true,
  },
  grayscale: {
    type: Boolean,
    default: false,
  },
  repeat: {
    type: Boolean,
    default: true,
  },
  staggered: {
    type: Boolean,
    default: true,
  },
  fullscreen: Boolean,
};
