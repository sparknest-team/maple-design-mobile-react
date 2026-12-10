"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { Textarea as TextareaControl } from "./Textarea";
import { textareaProps, type TextareaProps, type TextareaInstance } from "./props";

export const Textarea = withPropsDefaults<TextareaProps, TextareaInstance>(TextareaControl, textareaProps);
export { Textarea as default, Textarea as _TextareaComponent, textareaProps };
export type * from "./props";
