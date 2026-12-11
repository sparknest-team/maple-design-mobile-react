## Pagination API

Import `Pagination` along with `PaginationProps`, `PaginationPageSizeProps` and `PaginationInstance` from `@maple-design/ui-react/pagination`, and load its stylesheet from `@maple-design/ui-react/pagination/style`.

### Props

`autoAdjust` is enabled by default: changing the page size keeps the previously first visible record in view when possible, and shrinking `total` clamps the current page into range. When resizing and jumping in the same batch, the jump uses the page size already accepted at that point. Pressing Enter or leaving the jump input commits its draft; when responsive layout temporarily hides the jump input, unsubmitted text is preserved until the current page changes. If a focused ellipsis button disappears after jumping, focus moves to the accepted current page button.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `total` | `number` | - | Total number of records (required nonnegative safe integer). |
| `modelValue` | `number` | `undefined` | Controlled current page number, 1-based. |
| `defaultValue` | `number` | `1` | Initial 1-based page number in uncontrolled mode. |
| `pageSize` | `number` | `undefined` | Controlled number of records per page. |
| `defaultPageSize` | `number` | `10` | Initial number of records per page in uncontrolled mode. |
| `autoAdjust` | `boolean` | `true` | Automatically recalculates or clamps the current page when `pageSize` or `total` changes. |
| `disabled` | `boolean` | `false` | Disables all pagination controls. |
| `hideOnSinglePage` | `boolean` | `false` | Hides the pagination bar when there is at most one page. |
| `simple` | `boolean` | `false` | Enables the simplified pagination layout explicitly. |
| `responsive` | `boolean` | `true` | Switches automatically to the compact layout below `compactBreakpoint`. |
| `compactBreakpoint` | `number` | `480` | Container width threshold in pixels for switching to compact layout. |
| `showTotal` | `boolean` | `false` | Displays the total record count summary. |
| `showMore` | `boolean` | `false` | Shows interactive ellipsis step controls when pages are truncated. |
| `showJumper` | `boolean` | `false` | Displays the page jump input field. |
| `showPageSize` | `boolean` | `false` | Displays the page-size selector. |
| `pageSizeOptions` | `readonly number[]` | `[10, 20, 30, 40, 50]` | Available page sizes in the page-size selector. |
| `pageSizeProps` | `PaginationPageSizeProps` | - | Additional options for the page-size picker (`disabled`, `placement`, `popupContainer`, `className`, `style`). |
| `baseSize` | `number` | `6` | Base page window threshold before collapsing with ellipses (`1–201`). |
| `bufferSize` | `number` | `2` | Number of neighboring pages shown around the active page (`0–100`). |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Control size scale. |
| `elevation` | `boolean \| number` | `false` | Elevation level applied to page buttons. |
| `pageItemStyle` | `CSSProperties` | - | Custom inline style for page items. |
| `activePageItemStyle` | `CSSProperties` | - | Custom inline style for the active page item. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderTotal` | `(scope: { total: number }) => ReactNode` | Customizes the total record count display. |
| `renderPageItem` | `(scope: { page: number }) => ReactNode` | Customizes numbered page item content. |
| `renderPageItemStep` | `(scope: { type: 'previous' \| 'next' }) => ReactNode` | Customizes previous (`'previous'`) and next (`'next'`) step button content. |
| `renderPageItemEllipsis` | `() => ReactNode` | Customizes ellipsis button content. |
| `jumperPrepend` | `ReactNode` | Content rendered before the jump input in the full layout. |
| `jumperAppend` | `ReactNode` | Content rendered after the jump input in the full layout. |

### Event Callbacks

A page change or automatic adjustment invokes `onModelValueChange` before `onChange`; selecting another page size invokes `onPageSizeUpdate` before `onPageSizeChange`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onModelValueChange` | `(page: number) => void` | First callback invoked when the current page updates. |
| `onChange` | `(page: number) => void` | Invoked after `onModelValueChange` when the current page changes. |
| `onPageSizeUpdate` | `(size: number) => void` | First callback invoked when the page size updates. |
| `onPageSizeChange` | `(size: number) => void` | Invoked after `onPageSizeUpdate` when the page size changes. |

### Ref

`ref` (typed as `PaginationInstance`) points to the pagination root `HTMLElement`.
