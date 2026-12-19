import { fieldValue, withFieldValue } from "./field-path";
export interface FormRuleContext {
  model: Readonly<Record<string, unknown>> | undefined;
  field: string;
}
interface SchemaRule {
  safeParseAsync(value: unknown): Promise<{ success: true } | { success: false; error: { issues: readonly {message: string}[] } }>;
}
export type ValidationRule<Value = any, Api = unknown> = ((value: Value, apis: Api) => unknown) | SchemaRule;
export type FormRule<Value = any> = ValidationRule<Value, FormRuleContext>;

/** Run all rules, then report the first failure in declaration order. */
export async function firstValidationError<Value, Api>(
  rules: ValidationRule<Value, Api> | readonly ValidationRule<Value, Api>[] | undefined,
  value: Value,
  apis: Api,
): Promise<string | undefined> {
  const list: readonly ValidationRule<Value, Api>[] = !rules ? [] : Array.isArray(rules) ? rules : [rules];
  const results = await Promise.all(list.map(async rule => {
    if (typeof rule === "function") return rule(value, apis);
    if (typeof rule?.safeParseAsync === "function") return rule.safeParseAsync(value);
    return true;
  }));
  for (const result of results) {
    if (result && typeof result === "object" && Object.hasOwn(result, "success")) {
      const parsed = result as Awaited<ReturnType<SchemaRule["safeParseAsync"]>>;
      if (parsed.success === false) return parsed.error.issues[0]?.message ?? "";
    } else if (result !== true) {
      return String(result);
    }
  }
}
export type FormRules = Record<string, FormRule | FormRule[]>;
export interface FormValidatedError {
  field: string;
  label: string;
  value: unknown;
  message: string;
  type: string;
  isRequiredError: boolean;
}
export interface FieldValidation {
  model?: Record<string, unknown>;
  candidate?: {value: unknown};
  field: string;
  label: string;
  required?: boolean;
  requiredMessage?: string;
  emptyValues?: readonly unknown[];
  rules?: FormRule | FormRule[];
}

export async function validateItem({model, candidate, field, label, required, requiredMessage = "#{field}不能为空", emptyValues, rules}: FieldValidation): Promise<FormValidatedError | undefined> {
  const value = candidate ? candidate.value : fieldValue(model, field);
  if (candidate) model = withFieldValue(model ?? {}, field, value);
  const list = rules ? [...(Array.isArray(rules) ? rules : [rules])] : [];
  const isEmpty = (Array.isArray(value) && value.length === 0) ||
    (emptyValues ? emptyValues.includes(value) : value == null || (typeof value === "string" && !value.trim()));
  if (required) list.unshift(() => !isEmpty || requiredMessage.replace("#{field}", () => label || field));
  const message = await firstValidationError(list, value, {model, field});
  return message === undefined ? undefined : {field, label, value, message, type: "validator", isRequiredError: !!required && isEmpty};
}
