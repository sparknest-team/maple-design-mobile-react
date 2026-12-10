# Table

[React API reference](./api.en-US.md)

## Table interactions

Use `onRowDoubleClick`, `onRowContextMenu`, `onRowTouchStart`, `onRowTouchEnd` and `onRowTouchCancel` to receive the original row and its event. Touch callbacks receive the native `TouchEvent`. The cell callbacks `onCellDoubleClick`, `onCellContextMenu`, `onCellMouseEnter` and `onCellMouseLeave` also receive the column. `onHeaderClick` receives the column and click event. When rendering a custom row or cell, spread the supplied props to keep these handlers.

Use `renderSummaryCell` to customize the content of summary rows. It receives the summary record, column and summary-row index. [Page subtotal example](../example/demos/CustomCell.en-US.tsx).

Use `renderHead` to customize the visible `<thead>`. Spread the supplied props to retain the generated header rows and sticky behavior. Return `null` to use the default header.

Use `renderHeaderCellElement` to customize a native column header. Spread the supplied `props` to keep the generated ID, column span and sort or resize controls. Return `null` to use the default header. [Custom header example](../example/demos/CustomHeader.en-US.tsx).

Use `renderCellElement` to customize the native `<td>` of a data or summary cell. Spread the supplied `props` to retain content, spans, events and header references. An explicit `headers` value must reference header IDs in the same table. [Custom cell example](../example/demos/CustomCell.en-US.tsx).

Use `renderRow` with `record`, `rowIndex`, and `props` to customize data, nested and summary rows. Spread the supplied props onto a native `<tr>` to preserve cells and table events. Virtual tables omit automatic row positions while this renderer is present. [Custom row example](../example/demos/CustomRow.en-US.tsx).

Use `renderBody` to customize the generated `<tbody>` for both normal and virtual tables. Spread the supplied props onto the native body to preserve rows, measurements and striping. A virtual table calls the renderer for each mounted row group. With a custom body, the table omits its automatic virtual row count and indices and keeps the cell-to-header associations. [Custom body example](../example/demos/CustomBody.en-US.tsx).

Import Table from `@maple-design/ui-react/table` and styles from `@maple-design/ui-react/table/style`.

Use `columns` to describe headers and `children` to group columns. A `dataIndex` can address nested fields or array indices. Set `rowKey` to a stable record identifier. Columns can also be declared through `Table.Column`. A cell renderer receives the original record, column and page-local row index.

`rowNumber` is reserved. To display a page-local row number, declare a column and return `rowIndex + 1` from its cell renderer.

Pagination is enabled by default. Set `pagination.defaultPageSize` for the initial page size or `pagination={false}` to display all rows. The example uses `renderPagination` for previous and next buttons.

Use `defineTableConfig<Row>(config)` to check row keys and column fields. Columns accept nested paths and array indices. Sorting and filtering callbacks receive the business record. Use `rowClass(record, rowIndex)` to style rows by their original record and current page index.

With `summary` enabled, the first column displays `summaryText`. Numeric columns total the current page after filtering and sorting. Supply a function to return custom summary records. Use `renderSummaryCell` for their contents and `summarySpanMethod` to merge their cells.

Return `{ rowspan, colspan }` from `spanMethod` to merge body cells. Column indices start at the first data column. Set `spanAll` to include selection and expansion columns. Virtual scrolling mounts the visible window and any complete row spans that intersect it. Overlapping spans share a native row group.

Use `renderActions({ column, dataIndex })` to add a button beside a leaf data column’s title. The callback can update your filter state. Activating the button leaves column sorting unchanged. Group, selection and extra columns use their own headers.

Set `stickyHeader` to pin all header rows together in the page or nearest outer scroll container. A number sets the top offset in pixels, for example `stickyHeader={12}`. The header also stays visible when scrolling through virtual rows.

Use `draggable={{ type: "row" }}` to drag by row, or `type: "handle"` for a handle column with configurable `title`, `width` and `fixed`. Rows can move among siblings. On drop, `onChange(currentPage, extra, sorted)` receives `extra.type === "drag"` and the original record in `extra.dragTarget`. The first argument contains the current page. The third contains the full filtered, sorted result. Update your data to keep the new order.

Return an array from `components.operations({ dragHandle, expand, selection })` to reorder or omit enabled controls and add your own columns. Give each custom column a unique `name`, a `title` and a `render(record)` callback. The callback receives the original record. Summary rows reserve an empty cell for each operation.

## Row actions

Set `extraColumn` to add a fixed action column. It defaults to the right and is 28px wide. Use `renderExtraHeader(column)` for the heading and `renderExtraCell(({ record }) => …)` for each row’s actions. Pass `{ fixed: "left", width: 64, align: "center" }` to change its position, width and alignment. Sorting still uses the business column when both columns have the same `dataIndex`.

## Sorting and filtering

The order of `sortable.sortDirections` defines how clicking the header or pressing Enter or Space cycles through sorting and back to unsorted. Use `defaultSortOrder` to initialize the order or `sortOrder` to control it. A custom comparator receives the original records and the direction. Set `sorter: true` for server-side sorting.

On mobile, application controls can set a column’s `filterable.filteredValue`. The table filters before sorting and pagination. The instance methods `clearFilters` and `resetFilters` accept one or more fields. Use `clearSorters` or `resetSorters` to clear or restore sorting. The `onChange` callback receives the raw rows on the current page, the change reason and effective state, and the full result before pagination.

To build your own table UI, import `useTableFilters` and `useTableSorting` from `@maple-design/ui-react/table/features/filter` and `@maple-design/ui-react/table/features/sort`. Import `filterTableData` and `sortTableData` from the corresponding `/client` entries to process local data. Both return new arrays and preserve the original row objects. A column with `sorter: true` delegates sorting to the server. [Custom filtering and sorting example](../example/demos/HeadlessTableDemo.en-US.tsx).

## Row selection

Pass `rowSelection={{ showCheckedAll: true }}` for row checkboxes and a header checkbox. Select all affects enabled rows on the current page and preserves selections on other pages. Set `rowSelection.onlyCurrent` to clear selection on page changes or set `type: "radio"` for single selection.

Use `selectedKeys` and `onSelectedKeysChange` to control the selection. Numeric and string keys retain their types. The instance methods `select(key, checked?)` and `selectAll(checked?)` also notify selection changes.

## Tree rows and details

Supply nested rows in `children`. Pagination counts top-level rows, so expanded children stay on their parent's page. Use `expandedKeys` and `onExpandedKeysChange` to control expansion, or set the initial state with `defaultExpandedKeys`. Activating an expand button calls `onExpand(key, record)`.

Set `expandable` to add a details column. Each row can supply text or a render function in `expand`, or you can supply a common renderer with `expandable.expandedRowRender`. To fetch children on demand, pass `loadMore(record, done)`, call `done(children)` when the data arrives, and mark known leaves with `isLeaf: true`.

## Column widths and layout

The dispatch manifest gives the warehouse column a minimum width of 160px and the units column a width of 88px. With the default `fit`, flexible columns share the remaining space in proportion to their minimum widths. With `fit={false}`, columns with explicit widths also participate. The table scrolls horizontally when the container is too narrow for the column minimums.

With `tableLayout="auto"`, frozen offsets use column widths measured in the browser. Setting `maxHeight` or enabling column `ellipsis` switches the table to fixed layout.

Set `ellipsis` and `tooltip` on a column to reveal its full header title on hover or focus when it is clipped. Sortable headers use the same keyboard stop for the tooltip and sorting. You can pass Tooltip options to customize the hint. [Try resizing a clipped header](../example/demos/ClippedHeader.en-US.tsx).

Enable `columnResizable` to drag a column edge or focus its separator and use the arrow keys. Each step is 10px, or 50px with Shift. Home resets to the 40px minimum. Arrow directions reverse in RTL. `onColumnResize(dataIndex, width)` reports the field and requested width.

## Virtual scrolling

The depot directory uses `virtualListProps={{ height: 240, estimatedSize: 42, buffer: 3 }}` to mount the visible records plus three on either side. The estimate applies until the table measures a record. Variable-height measurement includes expanded children and details. Use a stable `rowKey` and set `pagination={false}` to scroll through the entire dataset.

Set `scrollbar` to enable embedded scrollbar tracks, or use `scrollbar={{ type: "track" }}` to reserve space beside the viewport. Virtual rows and sticky headers use the same scroll container.

## Complete examples

- [Dispatch manifest](../example/demos/TableDemo.en-US.tsx)
- [Expand region rows](../example/demos/TableExpansionDemo.en-US.tsx)
- [Select depots](../example/demos/TableSelectionDemo.en-US.tsx)
- [Merge delivery route cells](../example/demos/TableSpanDemo.en-US.tsx)
- [Virtualized depot directory](../example/demos/TableVirtualDemo.en-US.tsx)

Attach the ref to `Table` for imperative operations. `Table.Column` declares a column. Its React ref target type, `TableColumnInstance`, resolves to `never`.
