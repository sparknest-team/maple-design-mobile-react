## API

Import `List` and `ListItem` (or `List.Item`) from `@maple-design/ui-react/list`, and its stylesheet from `@maple-design/ui-react/list/style`.

### List Props

Supply rows declaratively via `List.Item` `children` or render `data` records with `renderItem` (`children` takes precedence when both are present).

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `data` | Data array rendered via `renderItem` (and optionally virtualized via `virtualListProps`). | `readonly T[]` | - |
| `size` | List item density and padding size. | `"sm" \| "md" \| "lg"` | `"md"` |
| `bordered` | Renders an outer border around the list. | `boolean` | `true` |
| `split` | Renders dividers between list items. | `boolean` | `true` |
| `loading` | Displays a loading overlay and sets `aria-busy` on the list container. | `boolean` | `false` |
| `maxHeight` | Maximum viewport height before vertical scrolling engages. | `number \| string` | `0` |
| `scrollbar` | Customizes the scrollbar or passes `false` for native browser scrolling. | `boolean \| ListScrollbarProps` | `true` |
| `virtualListProps` | Enables the virtual viewport for `data` rows (`{ height, estimatedSize, fixedSize, threshold, buffer, itemKey, component }`); provide a stable `itemKey` when rows can reorder. | `ListVirtualListProps<T>` | - |

### List Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Declarative `List.Item` elements, taking precedence over `data`. |
| `renderItem` | `(scope: { item: T; index: number }) => ReactNode` | Row renderer invoked for each entry in `data`. |
| `header` | `ReactNode` | Custom header content rendered above the items. |
| `footer` | `ReactNode` | Custom footer content rendered below the items. |
| `empty` | `ReactNode` | Custom empty state rendered when `data` is empty, `children` is omitted, and `loading` is `false`. |

### List Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onScroll` | `(event: Event) => void` | Fired with the native scroll `Event` when the list viewport scrolls. |

### List Methods

Access `ListExpose` (`ListInstance`) via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `scrollIntoView` | `(options: { index?: number; key?: number \| string; align?: "auto" \| "top" \| "bottom" }) => void` | Scrolls a virtualized `data` row into view by `index` or `key`. Offscreen targets scroll to an estimated offset first and refine alignment to the actual measured row once mounted. |

### ListItem Slots

`List.Item` (`ListItem`) forwards standard `HTMLDivElement` attributes and provides the following content slots:

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Primary row content. |
| `prefix` | `ReactNode` | Leading content rendered before the primary slot. |
| `suffix` | `ReactNode` | Trailing content rendered after the primary slot. |

### ListItem Methods

`ref` forwards to the row's root native `HTMLDivElement`.

## Types

```ts
import {
  ListItem,
  List,
  type ListEmits,
  type ListExpose,
  type ListInstance,
  type ListItemInstance,
  type ListItemProps,
  type ListProps,
  type ListScrollbarProps,
  type ListScrollOptions,
  type ListSize,
  type ListSlots,
  type ListVirtualListProps,
} from '@maple-design/ui-react'
```

```ts
export type ListSize = "sm" | "md" | "lg"
export type ListItemInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-list-background-color` | `var(--mp-sys-color-surface-page)` | `background` |
| `--mp-list-border-color` | `var(--mp-sys-surface-card-border-color)` | `border`, `border-bottom`, `border-top` |
| `--mp-list-border-radius` | `var(--mp-sys-surface-card-border-radius)` | `border-radius` |
| `--mp-list-border-width` | `var(--mp-sys-surface-card-border-width)` | `border`, `border-bottom`, `border-top` |
| `--mp-list-box-shadow` | `var(--mp-sys-surface-card-shadow)` | `box-shadow` |
| `--mp-list-empty-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-list-empty-padding` | `24px 16px` | `padding` |
| `--mp-list-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-list-font-size-header` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-list-font-weight-header` | `500` | `font-weight` |
| `--mp-list-item-prefix-margin-right` | `12px` | `margin-inline-end` |
| `--mp-list-item-suffix-margin-left` | `12px` | `margin-inline-start` |
| `--mp-list-line-height` | `1.5` | `line-height` |
| `--mp-list-line-height-header` | `1.5` | `line-height` |
| `--mp-list-loading-padding` | `16px` | `padding` |
| `--mp-list-size-lg-padding-horizontal-footer` | `20px` | `padding` |
| `--mp-list-size-lg-padding-horizontal-header` | `20px` | `padding` |
| `--mp-list-size-lg-padding-horizontal-item` | `20px` | `padding` |
| `--mp-list-size-lg-padding-vertical-footer` | `12px` | `padding` |
| `--mp-list-size-lg-padding-vertical-header` | `12px` | `padding` |
| `--mp-list-size-lg-padding-vertical-item` | `16px` | `padding` |
| `--mp-list-size-md-padding-horizontal-footer` | `16px` | `padding` |
| `--mp-list-size-md-padding-horizontal-header` | `16px` | `padding` |
| `--mp-list-size-md-padding-horizontal-item` | `16px` | `padding` |
| `--mp-list-size-md-padding-vertical-footer` | `12px` | `padding` |
| `--mp-list-size-md-padding-vertical-header` | `12px` | `padding` |
| `--mp-list-size-md-padding-vertical-item` | `12px` | `padding` |
| `--mp-list-size-sm-padding-horizontal-footer` | `12px` | `padding` |
| `--mp-list-size-sm-padding-horizontal-header` | `12px` | `padding` |
| `--mp-list-size-sm-padding-horizontal-item` | `12px` | `padding` |
| `--mp-list-size-sm-padding-vertical-footer` | `12px` | `padding` |
| `--mp-list-size-sm-padding-vertical-header` | `12px` | `padding` |
| `--mp-list-size-sm-padding-vertical-item` | `8px` | `padding` |
| `--mp-list-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-list-text-color-header` | `var(--mp-sys-color-content-primary)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-list-background-color: var(--mp-sys-color-surface-page);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
