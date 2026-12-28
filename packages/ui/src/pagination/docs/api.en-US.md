## API

Import `Pagination` along with `PaginationProps`, `PaginationPageSizeProps` and `PaginationInstance` from `@maple-design/ui-react/pagination`, and load its stylesheet from `@maple-design/ui-react/pagination/style`.

### Pagination Props

`autoAdjust` is enabled by default: changing the page size keeps the previously first visible record in view when possible, and shrinking `total` clamps the current page into range. When resizing and jumping in the same batch, the jump uses the page size already accepted at that point. Pressing Enter or leaving the jump input commits its draft; when responsive layout temporarily hides the jump input, unsubmitted text is preserved until the current page changes. If a focused ellipsis button disappears after jumping, focus moves to the accepted current page button.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `total` | Total number of records (required nonnegative safe integer). | `number` | - |
| `modelValue` | Controlled current page number, 1-based. | `number` | `undefined` |
| `defaultValue` | Initial 1-based page number in uncontrolled mode. | `number` | `1` |
| `pageSize` | Controlled number of records per page. | `number` | `undefined` |
| `defaultPageSize` | Initial number of records per page in uncontrolled mode. | `number` | `10` |
| `autoAdjust` | Automatically recalculates or clamps the current page when `pageSize` or `total` changes. | `boolean` | `true` |
| `disabled` | Disables all pagination controls. | `boolean` | `false` |
| `hideOnSinglePage` | Hides the pagination bar when there is at most one page. | `boolean` | `false` |
| `simple` | Enables the simplified pagination layout explicitly. | `boolean` | `false` |
| `responsive` | Switches automatically to the compact layout below `compactBreakpoint`. | `boolean` | `true` |
| `compactBreakpoint` | Container width threshold in pixels for switching to compact layout. | `number` | `480` |
| `showTotal` | Displays the total record count summary. | `boolean` | `false` |
| `showMore` | Shows interactive ellipsis step controls when pages are truncated. | `boolean` | `false` |
| `showJumper` | Displays the page jump input field. | `boolean` | `false` |
| `showPageSize` | Displays the page-size selector. | `boolean` | `false` |
| `pageSizeOptions` | Available page sizes in the page-size selector. | `readonly number[]` | `[10, 20, 30, 40, 50]` |
| `pageSizeProps` | Additional options for the page-size picker (`disabled`, `placement`, `popupContainer`, `className`, `style`). | `PaginationPageSizeProps` | - |
| `baseSize` | Base page window threshold before collapsing with ellipses (`1–201`). | `number` | `6` |
| `bufferSize` | Number of neighboring pages shown around the active page (`0–100`). | `number` | `2` |
| `size` | Control size scale. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `elevation` | Elevation level applied to page buttons. | `boolean \| number` | `false` |
| `pageItemStyle` | Custom inline style for page items. | `CSSProperties` | - |
| `activePageItemStyle` | Custom inline style for the active page item. | `CSSProperties` | - |

### Pagination Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderTotal` | `(scope: { total: number }) => ReactNode` | Customizes the total record count display. |
| `renderPageItem` | `(scope: { page: number }) => ReactNode` | Customizes numbered page item content. |
| `renderPageItemStep` | `(scope: { type: 'previous' \| 'next' }) => ReactNode` | Customizes previous (`'previous'`) and next (`'next'`) step button content. |
| `renderPageItemEllipsis` | `() => ReactNode` | Customizes ellipsis button content. |
| `jumperPrepend` | `ReactNode` | Content rendered before the jump input in the full layout. |
| `jumperAppend` | `ReactNode` | Content rendered after the jump input in the full layout. |

### Pagination Events

A page change or automatic adjustment invokes `onModelValueChange` before `onChange`; selecting another page size invokes `onPageSizeUpdate` before `onPageSizeChange`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onModelValueChange` | `(page: number) => void` | First callback invoked when the current page updates. |
| `onChange` | `(page: number) => void` | Invoked after `onModelValueChange` when the current page changes. |
| `onPageSizeUpdate` | `(size: number) => void` | First callback invoked when the page size updates. |
| `onPageSizeChange` | `(size: number) => void` | Invoked after `onPageSizeUpdate` when the page size changes. |

### Pagination Methods

`ref` (typed as `PaginationInstance`) points to the pagination root `HTMLElement`.

## Types

```ts
import {
  Pagination,
  type PaginationInstance,
  type PaginationPageSizeProps,
  type PaginationProps,
} from '@maple-design/ui-react'
```

```ts
export type PaginationInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-pagination-background-color-active` | `var(--mp-sys-color-state-selected)` | `background` |
| `--mp-pagination-color-active` | `var(--mp-sys-color-content-accent)` | `color` |
| `--mp-pagination-background-color-disabled` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-pagination-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-pagination-color-focus` | `var(--mp-sys-color-accent)` | Component styling |
| `--mp-pagination-focus-offset` | `1px` | Component styling |
| `--mp-pagination-focus-space` | `3px` | `padding` |
| `--mp-pagination-focus-width` | `2px` | Component styling |
| `--mp-pagination-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-pagination-gap` | `var(--mp-sys-space-5)` | `gap` |
| `--mp-pagination-background-color-hover` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-pagination-icon-size` | `16px` | `height`, `width` |
| `--mp-pagination-input-width` | `32px` | `width` |
| `--mp-pagination-item-background-color` | `transparent` | `background` |
| `--mp-pagination-item-border-color` | `transparent` | `border` |
| `--mp-pagination-item-border-radius` | `var(--mp-sys-control-border-radius)` | `border-radius` |
| `--mp-pagination-item-border-width` | `var(--mp-sys-control-border-width)` | `border` |
| `--mp-pagination-item-gap` | `var(--mp-sys-space-2)` | `gap`, `padding-inline-start` |
| `--mp-pagination-item-padding` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-pagination-select-width` | `max-content` | `width` |
| `--mp-pagination-size-lg` | `44px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-size-md` | `36px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-size-sm` | `28px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-size-xl` | `52px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-size-xs` | `24px` | `height`, `min-height`, `min-width` |
| `--mp-pagination-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-pagination-touch-size` | `44px` | `min-height` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-pagination-background-color-active: var(--mp-sys-color-state-selected);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
