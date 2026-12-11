export function choiceLimit(max?: number | string) {
  if (max === undefined || max === '' || Number.isNaN(Number(max))) {
    return Infinity
  }
  return Math.max(0, Math.floor(Number(max)))
}

export function toggleChoice<T>(values: readonly T[], value: T, checked: boolean, max?: number | string): T[] {
  if (checked) {
    return values.includes(value) || values.length >= choiceLimit(max) ? [...values] : [...values, value]
  }
  return values.filter((item) => !Object.is(item, value))
}

export interface ChoiceCandidate<T> {
  value: T
  disabled?: boolean
  readonly?: boolean
}

/** Bulk operations keep selected locked/unloaded values and only edit known enabled candidates. */
export function bulkChoices<T>(
  values: readonly T[],
  candidates: readonly ChoiceCandidate<T>[],
  inverse: boolean,
  max?: number | string,
): T[] {
  const locked = new Set(candidates.filter((item) => item.disabled || item.readonly).map((item) => item.value))
  const editable = [...new Set(candidates.filter((item) => !locked.has(item.value)).map((item) => item.value))]
  const result = inverse ? values.filter((value) => !editable.includes(value)) : [...values]
  for (const value of editable) {
    const selected = values.includes(value)
    if (!selected && result.length < choiceLimit(max)) {
      result.push(value)
    }
  }
  return result
}
