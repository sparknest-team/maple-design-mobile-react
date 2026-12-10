import type { Sorter, TableColumnData, TableData } from '../../../types'
import { leafColumns } from '../../columns'
import { sortRecords } from '../compute'

/** Sort a fresh array, preserving row identity and the remote-sort marker. */
export function sortTableData<Row extends TableData>(
  data: readonly Row[],
  sorter: Sorter | undefined,
  columns: readonly TableColumnData[],
): Row[] {
  const column = leafColumns(columns).find(column => column.dataIndex === sorter?.field)
  return sortRecords([...data], sorter, column, record => record)
}
