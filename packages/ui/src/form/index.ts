import type { FormProps, FormItemProps } from "./Form";
import type { CommitGuard } from "../_components/FieldEditor";
export * from "./Form";
export { Form as default, Form as _FormComponent } from "./Form";
export { FormItem as _FormItemComponent } from "./Form";
export { formProps, formItemProps } from "./props";
export { useFormErrorDescription } from "./context";
export { useFormItem, type UseFormItemOptions } from "./use-form-item";

export type FormFieldEditMode = NonNullable<FormProps["editMode"]>;
export type FormBeforeFieldCommit = CommitGuard<unknown>;
export type FormEmits = Pick<FormProps, "onSubmit" | "onSubmitSuccess" | "onSubmitFailed" | "onReset">;
export type FormSlots = Pick<FormProps, "children">;
export type FormItemSlots = Pick<FormItemProps, "children" | "label" | "help" | "extra">;
