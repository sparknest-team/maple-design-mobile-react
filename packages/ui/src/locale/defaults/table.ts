import type { Message } from '../types'

export const tableDefaults = {
  'table.selectRow': '选择行 {0}',
  'table.selectAll': '全选',
  'table.selectionColumn': '选择',
  'table.resizeColumn': '调整列宽 {0}',
  'table.expandRow': '展开行',
  'table.collapseRow': '收起行',
  'table.scrollable': '可滚动表格',
} satisfies Partial<Message>
