"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { Picker } from "./Picker";
import { pickerProps, type PickerInstance, type PickerProps } from "./props";
export const PickerComponent = withPropsDefaults<PickerProps, PickerInstance>(
  Picker, pickerProps,
);
