"use client";
import type { HTMLAttributes } from "react";
import { Input as InputControl } from "./Input";
import { InputPassword as Password } from "./InputPassword";
import { InputGroup as Group, InputGroupLabel as GroupLabel } from "./InputGroup";

import { withPropsDefaults } from "../_utils/with-props-defaults";
import { inputProps, inputPasswordProps, inputGroupProps, type InputProps, type InputInstance,
  type InputPasswordProps, type InputPasswordInstance, type InputGroupProps, type InputGroupInstance } from "./props";

// GroupLabel has no declared component props. Native span attributes pass through.
const InputGroupLabel = withPropsDefaults<HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>(GroupLabel, {});
const InputGroup = withPropsDefaults<InputGroupProps, InputGroupInstance>(Group, inputGroupProps);
const InputPassword = withPropsDefaults<InputPasswordProps, InputPasswordInstance>(Password, inputPasswordProps);
export const Input = Object.assign(withPropsDefaults<InputProps, InputInstance>(InputControl, inputProps), { Password: InputPassword, Group: InputGroup, GroupLabel: InputGroupLabel });
export { Input as default, Input as _InputComponent, InputPassword, InputPassword as _InputPasswordComponent,
  InputGroup, InputGroup as _InputGroupComponent, InputGroupLabel, InputGroupLabel as _InputGroupLabelComponent };
export * from "./props";
