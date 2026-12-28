## API

从 `@maple-design/ui-react/table` 导入 `Table`、`TableColumn`、`defineTableConfig`、结构组件 `Thead`、`Tbody`、`Tr`、`Th`、`Td` 及类型 `TableProps`、`TableInstance`、`TableColumnData`、`TablePaginationConfig`、`TablePaginationSlotProps`，从 `@maple-design/ui-react/table/style` 导入样式。

### Table Props

React `Activity` 隐藏表格时，尚未完成的子行异步加载失效；恢复显示后会清理旧加载指示，允许重新展开加载子行，且旧请求保留的回调不会写入恢复后的行。`loadMore` 同步抛错或返回被拒绝的 Promise 时，表格会清理该行加载状态并通过所属窗口的 `reportError`（不支持时回退至控制台）报告错误，之后可再次点击展开按钮重试；替换行对象或 `loadMore` 函数会使旧请求完成回调失效。`defaultSelectedKeys` 与 `defaultExpandedKeys` 在初始化时复制，接收键数组的回调各自收到独立副本；若回调中同步发起新的选择、展开/收起、筛选或排序操作，以新操作为准并停止旧操作尚未发出的通知。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `columns` | 列定义数组（也可配合 `Table.Column` 或 `defineTableConfig` 类型化生成）。 | `TableColumnData[]` | `[]` |
| `data` | 表格数据源数组。 | `TableData[]` | `[]` |
| `rowKey` | 每条数据记录唯一字符串或数字主键对应的字段名。 | `string` | `'key'` |
| `rowClass` | 数据行附加类名或按行返回类名的函数。 | `ClassName \| ((record: TableData, rowIndex: number) => ClassName)` | - |
| `tableLayout` | 原生表格布局算法。 | `'fixed' \| 'auto'` | `'fixed'` |
| `fit` | 是否将剩余可用宽度自动分配给弹性列。 | `boolean` | `true` |
| `columnResizable` | 固定布局（`tableLayout="fixed"`）下是否允许拖拽调整列宽。 | `boolean` | `false` |
| `height` | 内部滚动视口固定高度（数字表示像素；与 `maxHeight` 同时传入时受 `maxHeight` 约束上限）。 | `number \| string` | - |
| `maxHeight` | 内部滚动视口最大高度。 | `number \| string` | - |
| `stickyHeader` | 相对于外部滚动容器启用粘性表头；传数字（含 `0`）指定顶部像素偏移。 | `boolean \| number` | `false` |
| `stickyPagination` | 相对于外部滚动容器启用粘性分页栏；传数字（含 `0`）指定底部像素偏移。 | `boolean \| number` | `false` |
| `scrollbar` | 自定义滚动条配置；`false` 使用原生滚动条。 | `boolean \| ScrollbarProps` | `false` |
| `virtualListProps` | 虚拟滚动配置（支持 `height`、`threshold`、`estimatedSize`、`fixedSize`、`buffer`）。 | `TableVirtualListProps` | - |
| `showHeader` | 是否显示表头。 | `boolean` | `true` |
| `size` | 表格行密度与字号尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `bordered` | 是否显示表格及单元格边框。 | `boolean \| TableBorder` | `true` |
| `stripe` | 是否启用奇偶斑马纹背景。 | `boolean` | `false` |
| `hoverable` | 是否启用数据行悬停高亮反馈。 | `boolean` | `true` |
| `loading` | 表格等待加载反馈开关或 `Loading` 配置对象。 | `boolean \| Omit<LoadingProps, 'children'>` | `false` |
| `rowSelection` | 开启复选或单选行选择（`onlyCurrent` 将选择限制在当前页，翻页生效后先清空旧页选择再应用新页操作）。 | `TableRowSelection` | - |
| `selectedKeys` | 受控已选行主键列表。 | `TableRowKey[]` | - |
| `defaultSelectedKeys` | 非受控初始已选行主键列表。 | `TableRowKey[]` | - |
| `expandable` | 可展开行配置。 | `TableExpandable` | - |
| `expandedKeys` | 受控已展开行主键列表。 | `TableRowKey[]` | - |
| `defaultExpandedKeys` | 非受控初始已展开行主键列表。 | `TableRowKey[]` | - |
| `defaultExpandAllRows` | 初始化时是否默认展开全部可展开行。 | `boolean` | `false` |
| `loadMore` | 异步延迟加载树形子行的加载函数。 | `TableLoadMore` | - |
| `indentSize` | 树形子行每级缩进像素宽度。 | `number` | `16` |
| `showEmptyTree` | 子树为空时是否保留树缩进占位。 | `boolean` | `false` |
| `hideExpandButtonOnEmpty` | 子节点为空时是否隐藏展开按钮。 | `boolean` | `false` |
| `draggable` | 行拖拽排序配置（`type` 支持 `'row'` 或 `'handle'`；拖动中翻页按预览顺序展示，仅当松开时源行与目标行仍属同一同级父列表且顺序实际改变时才提交新顺序）。 | `TableDraggable` | - |
| `pagination` | 分页配置（传 `false` 关闭分页；内置分页器使用表格当前已接受的每页条数执行翻页和跳页；`pagination.container` 支持选择器或 DOM 元素挂载分页栏并保留交互状态）。 | `boolean \| TablePaginationConfig` | `true` |
| `components` | 自定义表格组件映射（如通过 `components.operations` 调整或替换内置拖拽、展开与选择操作列）。 | `TableComponents` | - |
| `extraColumn` | 独立渲染的业务扩展列配置。 | `boolean \| TableExtraColumnConfig` | `false` |
| `rowNumber` | 是否自动显示行号列及其配置。 | `boolean \| Record<string, unknown>` | - |
| `filterIconAlignLeft` | 表头筛选图标是否紧随标题左对齐。 | `boolean` | `false` |
| `spanMethod` | 数据单元格合并计算函数。 | `TableSpanMethod` | - |
| `spanAll` | 计算 `spanMethod` 合并列索引时是否将内置操作列一并纳入。 | `boolean` | `false` |
| `summary` | 开启底部合计或自定义汇总行生成函数。 | `boolean \| TableSummary` | - |
| `summaryText` | 默认合计行首列文案。 | `string` | `'Summary'` |
| `summarySpanMethod` | 汇总行单元格合并计算函数。 | `TableSpanMethod` | - |
| `dir` | 覆盖表格阅读方向。 | `'ltr' \| 'rtl'` | - |

### Table Slots

使用原生结构组件 `Table.Thead`、`Table.Tbody`、`Table.Tr`、`Table.Th`、`Table.Td`（或具名导入）可直接组合原生语义表格，各结构组件 `ref` 指向对应 DOM 元素。通过 `renderBody`、`renderRow`、`renderCellElement`、`renderHeaderCellElement` 替换原生元素时，请保留传入属性以维持行语义与表头关联。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 声明式 `Table.Column` 列或 `Table.Thead` / `Table.Tbody` 原生结构子项。 |
| `empty` | `ReactNode` | 无数据时的空状态内容。 |
| `footer` | `ReactNode` | 表格底部页脚内容。 |
| `paginationLeft` | `ReactNode` | 分页控件左侧附加内容。 |
| `paginationRight` | `ReactNode` | 分页控件右侧附加内容。 |
| `renderPagination` | `(scope: TablePaginationSlotProps) => ReactNode` | 仅替换表格管理的分页器主体，接收 `{ page, pageSize, total, onChange, onPageSizeChange }`。 |
| `renderExpandRow` | `(record: TableData) => ReactNode` | 自定义展开行详情内容。 |
| `renderExpandIcon` | `(expanded: boolean, record: TableData) => ReactNode` | 自定义行展开/收起按钮图标。 |
| `renderDragHandleIcon` | `() => ReactNode` | 自定义拖拽手柄列图标。 |
| `renderCell` | `(scope: CellScope) => ReactNode` | 全局自定义数据单元格内容。 |
| `renderSummaryCell` | `(scope: CellScope) => ReactNode` | 自定义汇总行单元格内容。 |
| `renderHead` | `TableHeadRenderer` | 替换原生 `<thead>` 元素。 |
| `renderBody` | `TableBodyRenderer` | 替换原生 `<tbody>` 元素。 |
| `renderRow` | `TableRowRenderer` | 替换原生 `<tr>` 行元素。 |
| `renderCellElement` | `TableCellElementRenderer` | 替换原生 `<td>` 数据单元格元素。 |
| `renderHeaderCellElement` | `TableHeaderCellElementRenderer` | 替换原生 `<th>` 表头单元格元素。 |

### Table Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onChange` | `(current: TableData[], extra: TableChangeExtra, sorted: TableDataWithRaw[]) => void` | 分页、排序、筛选或拖拽变更时触发，返回当前页原始记录、变更详情与完整有序结果（筛选值为独立副本）。 |
| `onPageChange` | `(page: number) => void` | 页码变化时触发。 |
| `onPageSizeChange` | `(size: number) => void` | 每页条数变化时触发。 |
| `onFilterChange` | `(field: string, values: string[]) => void` | 单列筛选值变化时触发（接收独立副本）。 |
| `onSorterChange` | `(field: string, direction: TableSortDirection) => void` | 单列排序方向变化时触发。 |
| `onColumnResize` | `(dataIndex: string, width: number) => void` | 拖拽调整列宽请求新宽度时触发。 |
| `onSelect` | `(keys: TableRowKey[], key: TableRowKey, record: TableData) => void` | 用户手动切换单行选中状态时触发。 |
| `onSelectAll` | `(checked: boolean) => void` | 用户切换表头全选状态时触发。 |
| `onSelectionChange` | `(keys: TableRowKey[]) => void` | 已选行键集合变化时触发。 |
| `onSelectedKeysChange` | `(keys: TableRowKey[]) => void` | 请求更新受控 `selectedKeys` 时触发。 |
| `onExpand` | `(key: TableRowKey, record: TableData) => void` | 用户手动展开或收起单行时触发。 |
| `onExpandedChange` | `(keys: TableRowKey[]) => void` | 已展开行键集合变化时触发。 |
| `onExpandedKeysChange` | `(keys: TableRowKey[]) => void` | 请求更新受控 `expandedKeys` 时触发。 |
| `onHeaderClick` | `(column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | 点击表头单元格时触发。 |
| `onRowClick` | `(record: TableData, event: MouseEvent<HTMLTableRowElement>) => void` | 点击数据行时触发。 |
| `onRowDoubleClick` | `(record: TableData, event: MouseEvent<HTMLTableRowElement>) => void` | 双击数据行时触发。 |
| `onRowContextMenu` | `(record: TableData, event: MouseEvent<HTMLTableRowElement>) => void` | 右键点击数据行时触发。 |
| `onRowTouchStart` | `(record: TableData, event: TouchEvent) => void` | 触屏按下数据行时触发。 |
| `onRowTouchEnd` | `(record: TableData, event: TouchEvent) => void` | 触屏抬起数据行时触发。 |
| `onRowTouchCancel` | `(record: TableData, event: TouchEvent) => void` | 数据行触摸取消时触发。 |
| `onCellClick` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | 点击数据单元格时触发。 |
| `onCellDoubleClick` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | 双击数据单元格时触发。 |
| `onCellContextMenu` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | 右键点击数据单元格时触发。 |
| `onCellMouseEnter` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | 鼠标移入数据单元格时触发。 |
| `onCellMouseLeave` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | 鼠标移出数据单元格时触发。 |

### Table Methods

通过 `ref` 获取 `TableInstance`（继承根表格容器 `HTMLDivElement` 并挂载以下控制方法）。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `select` | `(keys: TableRowKey \| TableRowKey[], checked?: boolean) => void` | 按当前行选择配置更新一个或多个行主键的选中状态。 |
| `selectAll` | `(checked?: boolean) => void` | 批量选中或取消选中所有可选行。 |
| `expand` | `(keys: TableRowKey \| TableRowKey[], expanded?: boolean) => void` | 更新指定行键（包括通过 `loadMore` 动态加载的子行）的展开状态。 |
| `expandAll` | `(expanded?: boolean) => void` | 根据 `data` 中的记录及其静态嵌套子行批量展开或收起全部行。 |
| `clearFilters` | `(fields?: string \| string[]) => void` | 清空全部或指定列键的筛选条件。 |
| `resetFilters` | `(fields?: string \| string[]) => void` | 将全部或指定列键的筛选条件恢复为初始默认筛选值。 |
| `clearSorters` | `() => void` | 清空当前排序状态。 |
| `resetSorters` | `() => void` | 将排序恢复为列上配置的默认排序状态。 |

## Types

```ts
import {
  defineTableConfig,
  Table,
  TableColumn,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TABLE_EXTRA_COLUMN_KEY,
  DEFAULT_EXTRA_COLUMN_WIDTH,
  getExtraColumnWidth,
  resolveExtraColumnConfig,
  type TableBodyRenderer,
  type TableBorder,
  type TableCellElementRenderer,
  type TableChangeExtra,
  type TableColumnData,
  type TableColumnInstance,
  type TableColumnProps,
  type TableComponents,
  type TableData,
  type TableDataPath,
  type TableDraggable,
  type TableExpandable,
  type TableExtraColumnConfig,
  type TableFilterable,
  type TableFilterData,
  type TableHeaderCellElementProps,
  type TableHeaderCellElementRenderer,
  type TableHeadRenderer,
  type TableInstance,
  type TableLoadMore,
  type TableOperationColumn,
  type TablePaginationConfig,
  type TablePaginationSlotProps,
  type TableProps,
  type TableRowKey,
  type TableRowRenderer,
  type TableRowSelection,
  type TableSortable,
  type TableVirtualListProps,
  type TbodyInstance,
  type TdInstance,
  type TheadInstance,
  type ThInstance,
  type TrInstance,
  type TypedTableColumn,
  type TypedTableConfig,
  type TypedTableExpandable,
  type TypedTableFilterable,
  type TypedTableRow,
  type TypedTableRowKey,
  type TypedTableSortable,
} from '@maple-design/ui-react'
```

### TableColumnData

`TableColumnData`（及声明式 `Table.Column`）用于描述单列或分组列。本地排序和本地筛选在本地分页之前执行；被 `ellipsis` 截断的表头支持鼠标悬停或键盘聚焦查看完整标题。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `dataIndex` | `string` | 数据字段路径（支持点路径访问嵌套属性）。 |
| `title` | `string \| (() => ReactNode)` | 列标题文案或渲染函数。 |
| `children` | `TableColumnData[]` | 表头分组嵌套子列数组。 |
| `width` | `number` | 固定像素列宽（不参与剩余弹性空间分配）。 |
| `minWidth` | `number` | 弹性列最小像素宽度（默认 `80`，按比例分配剩余宽度）。 |
| `align` | `'left' \| 'center' \| 'right'` | 列内容对齐方向。 |
| `fixed` | `'left' \| 'right'` | 将列固定在物理左侧或右侧边缘。 |
| `ellipsis` | `boolean` | 单行溢出时显示省略号。 |
| `tooltip` | `boolean \| Record<string, unknown>` | 配合 `ellipsis` 展示完整内容提示，支持传入 `Tooltip` 配置对象。 |
| `sortable` | `TableSortable` | 列排序配置（自定义 `sorter` 需自行按 `extra.direction` 处理升降序；`sorter: true` 关闭客户端内部排序）。 |
| `filterable` | `TableFilterable` | 列筛选配置（含 `filters`、`filter`、`multiple`、`filteredValue`、`defaultFilteredValue`、`triggerProps`）。 |
| `render` | `(data: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode` | 自定义该列单元格渲染内容。 |
| `cellClass` | `ClassName` | 同时作用于该列表头与表体单元格的类名。 |
| `headerCellClass` | `ClassName` | 该列表头单元格附加类名。 |
| `bodyCellClass` | `ClassName \| ((record: TableData) => ClassName)` | 该列表体单元格类名或按行计算函数。 |
| `summaryCellClass` | `ClassName \| ((record: TableData) => ClassName)` | 该列汇总单元格类名或按行计算函数。 |
| `cellStyle` | `CSSProperties` | 同时作用于该列表头与表体单元格的内联样式。 |
| `headerCellStyle` | `CSSProperties` | 该列表头单元格内联样式。 |
| `bodyCellStyle` | `CSSProperties \| ((record: TableData) => CSSProperties)` | 该列表体单元格内联样式或按行计算函数。 |
| `summaryCellStyle` | `CSSProperties \| ((record: TableData) => CSSProperties)` | 该列汇总单元格内联样式或按行计算函数。 |

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--mp-table-body-background-color` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-table-body-cell-background-color` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-table-body-cell-text-color` | `var(--mp-gray-10)` | `color` |
| `--mp-table-body-min-height` | `40px` | `min-height` |
| `--mp-table-body-row-background-color-active` | `var(--mp-sys-color-surface-muted)` | `background-color` |
| `--mp-table-body-row-active-dark-background-color` | `var(--mp-gray-2)` | `background-color` |
| `--mp-table-body-row-background-color-hover` | `var(--mp-sys-color-surface-muted)` | `background-color` |
| `--mp-table-body-sorted-cell-background-color` | `var(--mp-sys-color-surface-muted)` | `background-color` |
| `--mp-table-body-stripe-row-background-color` | `var(--mp-sys-color-surface-muted)` | `background-color` |
| `--mp-table-border-color` | `var(--mp-sys-color-border-default)` | `border`, `border-bottom`, `border-inline-end`, `border-inline-start`, `border-top`, `box-shadow` |
| `--mp-table-border-radius` | `var(--mp-sys-surface-card-border-radius)` | `border-radius`, `border-top-left-radius`, `border-top-right-radius` |
| `--mp-table-border-style` | `solid` | `border`, `border-bottom`, `border-inline-end`, `border-inline-start`, `border-top` |
| `--mp-table-border-width` | `var(--mp-sys-surface-card-border-width)` | `border`, `border-bottom`, `border-inline-end`, `border-inline-start`, `border-top`, `bottom`, `box-shadow`, `margin` |
| `--mp-table-column-handle-right` | `-4px` | `inset-inline-end` |
| `--mp-table-column-handle-width` | `8px` | `width` |
| `--mp-table-column-insert-empty-font-size` | `14px` | `font-size` |
| `--mp-table-column-insert-empty-line-height` | `22px` | `line-height` |
| `--mp-table-column-insert-empty-text-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-table-column-insert-group-margin-top` | `16px` | `margin-top` |
| `--mp-table-column-insert-group-title-font-size` | `12px` | `font-size` |
| `--mp-table-column-insert-group-title-line-height` | `20px` | `line-height` |
| `--mp-table-column-insert-group-title-margin-bottom` | `8px` | `margin-bottom` |
| `--mp-table-column-insert-group-title-text-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-table-column-insert-item-min-height` | `32px` | `min-height` |
| `--mp-table-column-insert-max-height` | `calc(100vh - 160px)` | `max-height` |
| `--mp-table-column-insert-padding` | `16px 20px` | `padding` |
| `--mp-table-drag-handle-col-width` | `40px` | `max-width`, `min-width`, `width` |
| `--mp-table-editable-body-cell-border-color` | `var(--mp-color-white)` | `border` |
| `--mp-table-empty-height` | `240px` | `height` |
| `--mp-table-empty-image-size` | `48px` | `font-size`, `height`, `width` |
| `--mp-table-expand-button-border-radius` | `2px` | `border-radius` |
| `--mp-table-expand-button-font-size` | `12px` | `font-size` |
| `--mp-table-expand-button-margin-right` | `var(--mp-sys-space-2)` | `margin-inline-end` |
| `--mp-table-expand-button-size` | `14px` | `height`, `line-height`, `width` |
| `--mp-table-expand-content-background-color` | `var(--mp-sys-color-surface-muted)` | `background-color` |
| `--mp-table-expand-content-background-color-hover` | `var(--mp-sys-color-surface-muted)` | `background-color` |
| `--mp-table-expand-icon-background-color` | `var(--mp-gray-3)` | `background-color` |
| `--mp-table-expand-icon-border-color` | `transparent` | `border` |
| `--mp-table-expand-icon-border-width` | `1px` | `border` |
| `--mp-table-expand-icon-col-width` | `40px` | `max-width`, `min-width`, `width` |
| `--mp-table-expand-icon-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-table-expand-icon-background-color-hover` | `var(--mp-gray-4)` | `background-color` |
| `--mp-table-expand-icon-border-color-hover` | `transparent` | `border-color` |
| `--mp-table-expand-icon-color-hover` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-table-expand-loading-icon-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-table-extra-column-icon-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-table-extra-column-icon-color-hover` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-table-filters-icon-font-size` | `16px` | `font-size` |
| `--mp-table-filters-icon-background-color-hover` | `var(--mp-sys-color-fill-strong)` | `background` |
| `--mp-table-filters-width` | `24px` | `width` |
| `--mp-table-header-cell-action-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-table-header-cell-action-color-hover` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-table-header-cell-action-margin-left` | `2px` | `margin-inline-start` |
| `--mp-table-header-cell-background-color` | `var(--mp-gray-2)` | `background-color` |
| `--mp-table-header-cell-text-color` | `var(--mp-gray-10)` | `color` |
| `--mp-table-header-filters-icon-color-active` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-table-header-filters-icon-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-table-header-filters-icon-background-color-hover` | `var(--mp-gray-4)` | `background-color` |
| `--mp-table-header-sorted-cell-background-color` | `var(--mp-gray-3)` | `background-color` |
| `--mp-table-header-sorted-cell-background-color-hover` | `color-mix(in srgb, var(--mp-gray-4) 50%, transparent)` | `background-color` |
| `--mp-table-header-sorter-icon-color-active` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-table-header-sorter-icon-color` | `var(--mp-gray-5)` | `color` |
| `--mp-table-header-sorter-icon-down-top` | `-3px` | `top` |
| `--mp-table-header-sorter-icon-font-size` | `12px` | `font-size` |
| `--mp-table-header-sorter-icon-height` | `8px` | `height`, `line-height` |
| `--mp-table-header-sorter-icon-left` | `1px` | `left` |
| `--mp-table-header-sorter-icon-margin-left` | `var(--mp-sys-space-4)` | `margin-inline-start` |
| `--mp-table-header-sorter-icon-next-color` | `var(--mp-gray-6)` | `color` |
| `--mp-table-header-sorter-icon-up-top` | `-2px` | `top` |
| `--mp-table-header-sorter-icon-width` | `14px` | `width` |
| `--mp-table-header-text-font-weight` | `var(--mp-sys-font-weight-medium)` | `font-weight` |
| `--mp-table-line-height` | `var(--mp-line-height)` | `line-height` |
| `--mp-table-pagination-margin` | `var(--mp-sys-space-5)` | `margin-bottom`, `margin-top` |
| `--mp-table-pagination-sticky-background-color` | `var(--mp-sys-color-surface-page)` | `background`, `background-color` |
| `--mp-table-pagination-sticky-padding` | `12px 0` | `padding` |
| `--mp-table-resizing-border-color` | `var(--mp-sys-color-action-primary)` | `border-inline-end-color` |
| `--mp-table-selection-col-width` | `40px` | `max-width`, `min-width`, `width` |
| `--mp-table-shadow-left` | `inset 6px 0 8px -3px rgba(0, 0, 0, 0.15)` | `box-shadow` |
| `--mp-table-shadow-right` | `inset -6px 0 8px -3px rgba(0, 0, 0, 0.15)` | `box-shadow` |
| `--mp-table-shadow-wrapper-width` | `10px` | `width` |
| `--mp-table-size-lg-extra-icon-font-size` | `16px` | `font-size` |
| `--mp-table-size-lg-extra-padding-horizontal` | `var(--mp-sys-space-2)` | `padding` |
| `--mp-table-size-lg-font-size` | `var(--mp-table-size-md-font-size)` | `font-size` |
| `--mp-table-size-lg-header-font-size` | `var(--mp-table-size-md-header-font-size)` | `font-size` |
| `--mp-table-size-lg-padding-horizontal` | `var(--mp-table-size-md-padding-horizontal)` | `margin`, `padding` |
| `--mp-table-size-lg-padding-vertical` | `var(--mp-table-size-md-padding-vertical)` | `margin`, `padding` |
| `--mp-table-size-md-extra-icon-font-size` | `16px` | `font-size` |
| `--mp-table-size-md-extra-padding-horizontal` | `var(--mp-sys-space-2)` | `padding` |
| `--mp-table-size-md-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-table-size-md-header-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-table-size-md-padding-horizontal` | `var(--mp-sys-space-6)` | `margin`, `padding` |
| `--mp-table-size-md-padding-vertical` | `9px` | `margin`, `padding` |
| `--mp-table-size-sm-extra-icon-font-size` | `14px` | `font-size` |
| `--mp-table-size-sm-extra-padding-horizontal` | `var(--mp-sys-space-1)` | `padding` |
| `--mp-table-size-sm-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-table-size-sm-header-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-table-size-sm-padding-horizontal` | `var(--mp-sys-space-6)` | `margin`, `padding` |
| `--mp-table-size-sm-padding-vertical` | `5px` | `margin`, `padding` |
| `--mp-table-size-xs-extra-icon-font-size` | `14px` | `font-size` |
| `--mp-table-size-xs-extra-padding-horizontal` | `var(--mp-sys-space-1)` | `padding` |
| `--mp-table-size-xs-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-table-size-xs-header-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-table-size-xs-padding-horizontal` | `var(--mp-sys-space-6)` | `margin`, `padding` |
| `--mp-table-size-xs-padding-vertical` | `2px` | `margin`, `padding` |
| `--mp-table-sticky-scrollbar-height` | `16px` | `height` |
| `--mp-table-sticky-scrollbar-opacity` | `0.8` | `opacity` |
| `--mp-table-tfoot-background-color` | `var(--mp-gray-2)` | `background-color` |
| `--mp-table-th-actions-margin-left` | `8px` | `margin-inline-start` |
| `--mp-table-transition-duration` | `var(--mp-sys-motion-duration-fast)` | `transition` |
| `--mp-table-transition-timing-function` | `linear` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --mp-table-body-cell-text-color: var(--mp-gray-10);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
