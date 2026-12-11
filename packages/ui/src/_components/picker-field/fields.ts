export const dateFields = ['year', 'month', 'day'] as const
export const timeFields = ['hour', 'minute', 'second'] as const
export type TimePickerField = typeof timeFields[number]

function fieldListProp(allowed: readonly string[]) {
  return {
    type: Array,
    validator: (values: unknown) => Array.isArray(values) && values.length > 0 &&
      new Set(values).size === values.length && values.every(value => allowed.includes(value)),
  } as const
}

export const datePickerFieldsProp = fieldListProp(dateFields)
export const timePickerFieldsProp = fieldListProp(timeFields)

export function pickerFieldIndexes(
  fields: readonly TimePickerField[] | undefined,
  allowed: readonly string[],
  defaults: number[],
) {
  if (!fields) return defaults
  return [...new Set(fields)].map((field) => allowed.indexOf(field)).filter((index) => index >= 0)
}
