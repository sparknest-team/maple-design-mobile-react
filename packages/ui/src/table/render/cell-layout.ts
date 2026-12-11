import type { CSSProperties } from 'react'
import type { TableColumnData, TableOperationColumn } from '../types'
import { getColumnLayoutKey } from '../extra-column'
import { frozenColumnOffset, operationFixedOffset, operationStickyOffset } from '../kernel/frozen-columns'

export const getOperationFixedNumber = (column: TableOperationColumn, operations: TableOperationColumn[]) =>
  operationFixedOffset(column, operations)

export const getFixedNumber = (
  column: TableColumnData,
  {
    dataColumns,
    operations,
  }: {
    dataColumns: TableColumnData[]
    operations: TableOperationColumn[]
  },
  tableLayout?: 'fixed' | 'auto',
  dir: 'ltr' | 'rtl' = 'ltr',
) => frozenColumnOffset(column, { dataColumns, operations, keyOf: getColumnLayoutKey }, tableLayout, dir)

export function getFixedCls(prefix: string, column: Pick<TableColumnData,'fixed'|'isLastLeftFixed'|'isFirstRightFixed'>, hideLeftBoundary=false): string {
  if (!column.fixed) return ''
  const base = prefix + '-col-fixed-' + column.fixed
  if (column.fixed === 'left' && column.isLastLeftFixed && !hideLeftBoundary) return base + ' ' + base + '-last'
  if (column.fixed === 'right' && column.isFirstRightFixed) return base + ' ' + base + '-first'
  return base
}

export const getStyle = (
  column: TableColumnData,
  {
    dataColumns,
    operations,
  }: {
    dataColumns: TableColumnData[]
    operations: TableOperationColumn[]
  },
  tableLayout?: 'fixed' | 'auto',
  dir: 'ltr' | 'rtl' = 'ltr',
): CSSProperties => {
  if (column.fixed) {
    const offset = `${getFixedNumber(column, { dataColumns, operations }, tableLayout, dir)}px`
    if (column.fixed === 'left') {
      return {
        left: offset,
      }
    }
    return {
      right: offset,
    }
  }
  return {}
}

export const getOperationStyle = (column: TableOperationColumn, operations: TableOperationColumn[], dir: 'ltr' | 'rtl' = 'ltr', dataColumns: TableColumnData[] = [], tableLayout?: 'fixed' | 'auto') => {
  if (column.fixed) {
    return {
      left: `${operationStickyOffset(column, operations, dir, dataColumns, tableLayout)}px`,
    }
  }
  return {}
}
