import type { TableData } from './types'

export function getValueByPath(record: TableData, field: string): TableData[string] {
  let value = record
  for (const key of field.replace(/\[(\w+)\]/g, '.$1').split('.')) {
    if (!key || !value || typeof value !== 'object') return undefined
    value = value[key]
  }
  return value
}
