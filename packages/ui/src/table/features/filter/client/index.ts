import type { Filters, TableColumnData, TableData } from '../../../types'
import { leafColumns } from '../../columns'
import { matchesRecord } from '../compute'

/** Filter flat rows while preserving the original records. */
export function filterTableData<Row extends TableData>(
  data: readonly Row[],
  filters: Filters,
  columns: readonly TableColumnData[],
): Row[] {
  const byField = new Map(leafColumns(columns).map(column => [column.dataIndex, column]))
  return data.filter(record =>
    matchesRecord(record, () => filters, field => byField.get(field)),
  )
}
