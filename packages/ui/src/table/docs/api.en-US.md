## API

Import `Table`, `TableColumn`, `defineTableConfig`, structural elements `Thead`, `Tbody`, `Tr`, `Th`, `Td`, and types `TableProps`, `TableInstance`, `TableColumnData`, `TablePaginationConfig`, `TablePaginationSlotProps` from `@maple-design/ui-react/table`, and load `@maple-design/ui-react/table/style` for styles.

### Table Props

When React `Activity` hides a table, pending child-row loads are retired; restoring the table clears their loading indicator so the row can be expanded and loaded again, and stale completions cannot populate the restored row. If `loadMore` throws or rejects, the table clears the row's loading state and reports the error through its owning window's `reportError` (falling back to the console when unavailable) so the expander can retry; replacing the record object or `loadMore` invalidates old completion callbacks. `defaultSelectedKeys` and `defaultExpandedKeys` are copied at initialization, and every callback receiving keys or filter values receives its own copy; if a callback initiates a new selection, expand/collapse, filter or sort change, the newer operation supersedes pending notifications from the earlier one.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `columns` | Column definitions (can also be authored via `Table.Column` or typed `defineTableConfig`). | `TableColumnData[]` | `[]` |
| `data` | Array of row data records. | `TableData[]` | `[]` |
| `rowKey` | Property name holding each record's unique string or numeric key. | `string` | `'key'` |
| `rowClass` | Additional class name or per-row class resolver for body rows. | `ClassName \| ((record: TableData, rowIndex: number) => ClassName)` | - |
| `tableLayout` | Native CSS table layout mode. | `'fixed' \| 'auto'` | `'fixed'` |
| `fit` | Distributes remaining width proportionally across flexible columns. | `boolean` | `true` |
| `columnResizable` | Enables interactive column resizing in `tableLayout="fixed"` mode. | `boolean` | `false` |
| `height` | Fixed viewport height for internal scrolling (numbers use pixels; capped by `maxHeight` when both are set). | `number \| string` | - |
| `maxHeight` | Maximum internal scrolling viewport height. | `number \| string` | - |
| `stickyHeader` | Enables sticky header positioning relative to the outer scroll container; numbers (including `0`) set the pixel top offset. | `boolean \| number` | `false` |
| `stickyPagination` | Enables sticky pagination footer positioning; numbers (including `0`) set the pixel bottom offset. | `boolean \| number` | `false` |
| `scrollbar` | Custom scrollbar options, or `false` for native scrolling. | `boolean \| ScrollbarProps` | `false` |
| `virtualListProps` | Virtual row scrolling options (`height`, `threshold`, `estimatedSize`, `fixedSize`, `buffer`). | `TableVirtualListProps` | - |
| `showHeader` | Shows or hides the table header. | `boolean` | `true` |
| `size` | Table density scale. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `bordered` | Configures table and cell borders. | `boolean \| TableBorder` | `true` |
| `stripe` | Enables alternating row background stripes. | `boolean` | `false` |
| `hoverable` | Enables row hover highlight feedback. | `boolean` | `true` |
| `loading` | Boolean loading flag or `Loading` configuration object. | `boolean \| Omit<LoadingProps, 'children'>` | `false` |
| `rowSelection` | Enables checkbox or radio row selection (`onlyCurrent` scopes selection to the active page and clears the previous page's selection once a page change is accepted). | `TableRowSelection` | - |
| `selectedKeys` | Controlled array of selected row keys. | `TableRowKey[]` | - |
| `defaultSelectedKeys` | Initial selected row keys in uncontrolled mode. | `TableRowKey[]` | - |
| `expandable` | Expandable row configuration. | `TableExpandable` | - |
| `expandedKeys` | Controlled array of expanded row keys. | `TableRowKey[]` | - |
| `defaultExpandedKeys` | Initial expanded row keys in uncontrolled mode. | `TableRowKey[]` | - |
| `defaultExpandAllRows` | Expands all static expandable rows on initial mount. | `boolean` | `false` |
| `loadMore` | Deferred child-row loader function. | `TableLoadMore` | - |
| `indentSize` | Indentation width in pixels per tree nesting level. | `number` | `16` |
| `showEmptyTree` | Preserves tree indent placeholders when a tree has no children. | `boolean` | `false` |
| `hideExpandButtonOnEmpty` | Hides the expand toggle on rows with empty `children`. | `boolean` | `false` |
| `draggable` | Row drag-and-drop configuration (`type` `'row'` or `'handle'`; pagination reflects live drag preview, and drops commit only when source and target still share a sibling list and order changed). | `TableDraggable` | - |
| `pagination` | Pagination options (`false` disables paging; built-in paging uses the currently accepted page size; `pagination.container` portals the footer to an element or selector while preserving live state). | `boolean \| TablePaginationConfig` | `true` |
| `components` | Custom component overrides (such as `components.operations` to reorder or replace drag, expand and selection columns). | `TableComponents` | - |
| `extraColumn` | Independently rendered business extra column configuration. | `boolean \| TableExtraColumnConfig` | `false` |
| `rowNumber` | Prepends an automatic row-number column. | `boolean \| Record<string, unknown>` | - |
| `filterIconAlignLeft` | Aligns header filter icons immediately next to the column title. | `boolean` | `false` |
| `spanMethod` | Row/column cell span resolver for body cells. | `TableSpanMethod` | - |
| `spanAll` | Includes operation columns in `spanMethod` column indices when `true`. | `boolean` | `false` |
| `summary` | Enables built-in totals or custom summary row builders. | `boolean \| TableSummary` | - |
| `summaryText` | Default label for the first summary cell. | `string` | `'Summary'` |
| `summarySpanMethod` | Cell span resolver for summary rows. | `TableSpanMethod` | - |
| `dir` | Explicit reading direction override. | `'ltr' \| 'rtl'` | - |

### Table Slots

Compose native semantic markup with `Table.Thead`, `Table.Tbody`, `Table.Tr`, `Table.Th` and `Table.Td` (whose `ref` props forward their underlying DOM elements). When replacing native elements with `renderBody`, `renderRow`, `renderCellElement` or `renderHeaderCellElement`, preserve the supplied props to maintain row semantics and header associations.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Declarative `Table.Column` definitions or structural `Table.Thead` / `Table.Tbody` markup. |
| `empty` | `ReactNode` | Custom empty state content when there are no rows. |
| `footer` | `ReactNode` | Table footer content. |
| `paginationLeft` | `ReactNode` | Content placed before the pagination controls. |
| `paginationRight` | `ReactNode` | Content placed after the pagination controls. |
| `renderPagination` | `(scope: TablePaginationSlotProps) => ReactNode` | Replaces just the pager inside the table-managed footer, receiving `{ page, pageSize, total, onChange, onPageSizeChange }`. |
| `renderExpandRow` | `(record: TableData) => ReactNode` | Renders expanded detail row content. |
| `renderExpandIcon` | `(expanded: boolean, record: TableData) => ReactNode` | Customizes the row expand/collapse button icon. |
| `renderDragHandleIcon` | `() => ReactNode` | Customizes the drag handle column icon. |
| `renderCell` | `(scope: CellScope) => ReactNode` | Global fallback cell content renderer. |
| `renderSummaryCell` | `(scope: CellScope) => ReactNode` | Customizes summary row cell content. |
| `renderHead` | `TableHeadRenderer` | Replaces the native `<thead>` element. |
| `renderBody` | `TableBodyRenderer` | Replaces the native `<tbody>` element. |
| `renderRow` | `TableRowRenderer` | Replaces the native `<tr>` element. |
| `renderCellElement` | `TableCellElementRenderer` | Replaces the native `<td>` cell element. |
| `renderHeaderCellElement` | `TableHeaderCellElementRenderer` | Replaces the native `<th>` header cell element. |

### Table Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(current: TableData[], extra: TableChangeExtra, sorted: TableDataWithRaw[]) => void` | Reports the current page of original records, pagination/sorter/filter/drag details, and the ordered full result (filter values are independent copies). |
| `onPageChange` | `(page: number) => void` | Fired when the active page changes. |
| `onPageSizeChange` | `(size: number) => void` | Fired when the page size changes. |
| `onFilterChange` | `(field: string, values: string[]) => void` | Fired with an independent copy of filter values when a column filter updates. |
| `onSorterChange` | `(field: string, direction: TableSortDirection) => void` | Fired when a column sort direction changes. |
| `onColumnResize` | `(dataIndex: string, width: number) => void` | Fired with the requested width when resizing a column. |
| `onSelect` | `(keys: TableRowKey[], key: TableRowKey, record: TableData) => void` | Fired when the user toggles a single row's selection. |
| `onSelectAll` | `(checked: boolean) => void` | Fired when the user toggles header select-all. |
| `onSelectionChange` | `(keys: TableRowKey[]) => void` | Fired whenever selected row keys change. |
| `onSelectedKeysChange` | `(keys: TableRowKey[]) => void` | Fired when requesting a controlled `selectedKeys` update. |
| `onExpand` | `(key: TableRowKey, record: TableData) => void` | Fired when the user expands or collapses a row. |
| `onExpandedChange` | `(keys: TableRowKey[]) => void` | Fired whenever expanded row keys change. |
| `onExpandedKeysChange` | `(keys: TableRowKey[]) => void` | Fired when requesting a controlled `expandedKeys` update. |
| `onHeaderClick` | `(column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | Fired when a header cell is clicked. |
| `onRowClick` | `(record: TableData, event: MouseEvent<HTMLTableRowElement>) => void` | Fired when a body row is clicked. |
| `onRowDoubleClick` | `(record: TableData, event: MouseEvent<HTMLTableRowElement>) => void` | Fired when a body row is double-clicked. |
| `onRowContextMenu` | `(record: TableData, event: MouseEvent<HTMLTableRowElement>) => void` | Fired on body row context menu activation. |
| `onRowTouchStart` | `(record: TableData, event: TouchEvent) => void` | Fired on mobile row `touchstart`. |
| `onRowTouchEnd` | `(record: TableData, event: TouchEvent) => void` | Fired on mobile row `touchend`. |
| `onRowTouchCancel` | `(record: TableData, event: TouchEvent) => void` | Fired on mobile row `touchcancel`. |
| `onCellClick` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | Fired when a data cell is clicked. |
| `onCellDoubleClick` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | Fired when a data cell is double-clicked. |
| `onCellContextMenu` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | Fired on data cell context menu activation. |
| `onCellMouseEnter` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | Fired when the pointer enters a data cell. |
| `onCellMouseLeave` | `(record: TableData, column: TableColumnData, event: MouseEvent<HTMLTableCellElement>) => void` | Fired when the pointer leaves a data cell. |

### Table Methods

`ref` exposes `TableInstance` (extending the container `HTMLDivElement` with the methods below).

| Method | Signature | Description |
| --- | --- | --- |
| `select` | `(keys: TableRowKey \| TableRowKey[], checked?: boolean) => void` | Updates selection for specific row keys through the active selection rules. |
| `selectAll` | `(checked?: boolean) => void` | Selects or clears all eligible rows. |
| `expand` | `(keys: TableRowKey \| TableRowKey[], expanded?: boolean) => void` | Updates expansion for specific row keys (including rows loaded dynamically via `loadMore`). |
| `expandAll` | `(expanded?: boolean) => void` | Rebuilds expanded state across all static rows and nested children in `data`. |
| `clearFilters` | `(fields?: string \| string[]) => void` | Clears active filters for all columns or the specified column key(s). |
| `resetFilters` | `(fields?: string \| string[]) => void` | Restores default filter values for all columns or the specified column key(s). |
| `clearSorters` | `() => void` | Clears active sorting. |
| `resetSorters` | `() => void` | Restores the default column sorter. |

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

`TableColumnData` (and declarative `Table.Column`) configures individual or grouped columns. Client-side sorting and filtering run before local pagination, and a truncated `ellipsis` header reveals its full title on hover or keyboard focus.

| Field | Type | Description |
| --- | --- | --- |
| `dataIndex` | `string` | Field key or dot-separated nested path on `TableData`. |
| `title` | `string \| (() => ReactNode)` | Header label or custom title renderer. |
| `children` | `TableColumnData[]` | Nested child columns for grouped headers. |
| `width` | `number` | Fixed column width in pixels (excluded from `fit` distribution). |
| `minWidth` | `number` | Minimum pixel width for flexible columns (defaults to `80`). |
| `align` | `'left' \| 'center' \| 'right'` | Cell text alignment. |
| `fixed` | `'left' \| 'right'` | Pins the column to the physical left or right edge. |
| `ellipsis` | `boolean` | Truncates single-line overflow with an ellipsis. |
| `tooltip` | `boolean \| Record<string, unknown>` | Enables a tooltip hint for truncated text or accepts `Tooltip` props. |
| `sortable` | `TableSortable` | Column sorting configuration (custom `sorter` comparators must respect `extra.direction`; `sorter: true` disables internal sorting). |
| `filterable` | `TableFilterable` | Column filtering configuration (`filters`, `filter`, `multiple`, `filteredValue`, `defaultFilteredValue`, `triggerProps`). |
| `render` | `(data: { record: TableData; column: TableColumnData; rowIndex: number }) => ReactNode` | Custom cell renderer for this column. |
| `cellClass` | `ClassName` | Class name applied to both header and body cells in this column. |
| `headerCellClass` | `ClassName` | Class name applied to this column's header cell. |
| `bodyCellClass` | `ClassName \| ((record: TableData) => ClassName)` | Class name or per-row resolver for body cells. |
| `summaryCellClass` | `ClassName \| ((record: TableData) => ClassName)` | Class name or per-row resolver for summary cells. |
| `cellStyle` | `CSSProperties` | Inline style applied to both header and body cells. |
| `headerCellStyle` | `CSSProperties` | Inline style applied to this column's header cell. |
| `bodyCellStyle` | `CSSProperties \| ((record: TableData) => CSSProperties)` | Inline style or per-row resolver for body cells. |
| `summaryCellStyle` | `CSSProperties \| ((record: TableData) => CSSProperties)` | Inline style or per-row resolver for summary cells. |

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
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

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-table-body-cell-text-color: var(--mp-gray-10);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
