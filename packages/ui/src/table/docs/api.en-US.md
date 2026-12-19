## Table API

Import `Table`, `TableColumn`, `defineTableConfig`, structural elements `Thead`, `Tbody`, `Tr`, `Th`, `Td`, and types `TableProps`, `TableInstance`, `TableColumnData`, `TablePaginationConfig`, `TablePaginationSlotProps` from `@maple-design/ui-react/table`, and load `@maple-design/ui-react/table/style` for styles.

### Table Props

When React `Activity` hides a table, pending child-row loads are retired; restoring the table clears their loading indicator so the row can be expanded and loaded again, and stale completions cannot populate the restored row. If `loadMore` throws or rejects, the table clears the row's loading state and reports the error through its owning window's `reportError` (falling back to the console when unavailable) so the expander can retry; replacing the record object or `loadMore` invalidates old completion callbacks. `defaultSelectedKeys` and `defaultExpandedKeys` are copied at initialization, and every callback receiving keys or filter values receives its own copy; if a callback initiates a new selection, expand/collapse, filter or sort change, the newer operation supersedes pending notifications from the earlier one.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `TableColumnData[]` | `[]` | Column definitions (can also be authored via `Table.Column` or typed `defineTableConfig`). |
| `data` | `TableData[]` | `[]` | Array of row data records. |
| `rowKey` | `string` | `'key'` | Property name holding each record's unique string or numeric key. |
| `rowClass` | `ClassName \| ((record: TableData, rowIndex: number) => ClassName)` | - | Additional class name or per-row class resolver for body rows. |
| `tableLayout` | `'fixed' \| 'auto'` | `'fixed'` | Native CSS table layout mode. |
| `fit` | `boolean` | `true` | Distributes remaining width proportionally across flexible columns. |
| `columnResizable` | `boolean` | `false` | Enables interactive column resizing in `tableLayout="fixed"` mode. |
| `height` | `number \| string` | - | Fixed viewport height for internal scrolling (numbers use pixels; capped by `maxHeight` when both are set). |
| `maxHeight` | `number \| string` | - | Maximum internal scrolling viewport height. |
| `stickyHeader` | `boolean \| number` | `false` | Enables sticky header positioning relative to the outer scroll container; numbers (including `0`) set the pixel top offset. |
| `stickyPagination` | `boolean \| number` | `false` | Enables sticky pagination footer positioning; numbers (including `0`) set the pixel bottom offset. |
| `scrollbar` | `boolean \| ScrollbarProps` | `false` | Custom scrollbar options, or `false` for native scrolling. |
| `virtualListProps` | `TableVirtualListProps` | - | Virtual row scrolling options (`height`, `threshold`, `estimatedSize`, `fixedSize`, `buffer`). |
| `showHeader` | `boolean` | `true` | Shows or hides the table header. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Table density scale. |
| `bordered` | `boolean \| TableBorder` | `true` | Configures table and cell borders. |
| `stripe` | `boolean` | `false` | Enables alternating row background stripes. |
| `hoverable` | `boolean` | `true` | Enables row hover highlight feedback. |
| `loading` | `boolean \| Omit<LoadingProps, 'children'>` | `false` | Boolean loading flag or `Loading` configuration object. |
| `rowSelection` | `TableRowSelection` | - | Enables checkbox or radio row selection (`onlyCurrent` scopes selection to the active page and clears the previous page's selection once a page change is accepted). |
| `selectedKeys` | `TableRowKey[]` | - | Controlled array of selected row keys. |
| `defaultSelectedKeys` | `TableRowKey[]` | - | Initial selected row keys in uncontrolled mode. |
| `expandable` | `TableExpandable` | - | Expandable row configuration. |
| `expandedKeys` | `TableRowKey[]` | - | Controlled array of expanded row keys. |
| `defaultExpandedKeys` | `TableRowKey[]` | - | Initial expanded row keys in uncontrolled mode. |
| `defaultExpandAllRows` | `boolean` | `false` | Expands all static expandable rows on initial mount. |
| `loadMore` | `TableLoadMore` | - | Deferred child-row loader function. |
| `indentSize` | `number` | `16` | Indentation width in pixels per tree nesting level. |
| `showEmptyTree` | `boolean` | `false` | Preserves tree indent placeholders when a tree has no children. |
| `hideExpandButtonOnEmpty` | `boolean` | `false` | Hides the expand toggle on rows with empty `children`. |
| `draggable` | `TableDraggable` | - | Row drag-and-drop configuration (`type` `'row'` or `'handle'`; pagination reflects live drag preview, and drops commit only when source and target still share a sibling list and order changed). |
| `pagination` | `boolean \| TablePaginationConfig` | `true` | Pagination options (`false` disables paging; built-in paging uses the currently accepted page size; `pagination.container` portals the footer to an element or selector while preserving live state). |
| `components` | `TableComponents` | - | Custom component overrides (such as `components.operations` to reorder or replace drag, expand and selection columns). |
| `extraColumn` | `boolean \| TableExtraColumnConfig` | `false` | Independently rendered business extra column configuration. |
| `rowNumber` | `boolean \| Record<string, unknown>` | - | Prepends an automatic row-number column. |
| `filterIconAlignLeft` | `boolean` | `false` | Aligns header filter icons immediately next to the column title. |
| `spanMethod` | `TableSpanMethod` | - | Row/column cell span resolver for body cells. |
| `spanAll` | `boolean` | `false` | Includes operation columns in `spanMethod` column indices when `true`. |
| `summary` | `boolean \| TableSummary` | - | Enables built-in totals or custom summary row builders. |
| `summaryText` | `string` | `'Summary'` | Default label for the first summary cell. |
| `summarySpanMethod` | `TableSpanMethod` | - | Cell span resolver for summary rows. |
| `dir` | `'ltr' \| 'rtl'` | - | Explicit reading direction override. |

### Table Render Props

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

### Table Event Callbacks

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

### Table Instance Methods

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

### TableColumnData Fields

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
