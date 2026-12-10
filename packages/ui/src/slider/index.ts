import type { SliderProps } from "./Slider";

export { Slider, Slider as _SliderComponent, Slider as default, sliderProps } from "./Slider";
export type { SliderProps, SliderModelValue, SliderOrientation, SliderTooltipFormatter, SliderTooltipVisibility } from "./Slider";
export type { SliderInstance, SliderInstance as SliderExpose } from "./SliderTrack";
export type { SliderValue } from "./model";

export type SliderEmits = Pick<SliderProps, "onValueChange" | "onChange" | "onStart" | "onEnd">;
export type SliderSlots = Pick<SliderProps, "renderRead" | "renderButton">;
