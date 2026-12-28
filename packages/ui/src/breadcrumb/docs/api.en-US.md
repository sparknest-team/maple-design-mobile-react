## API

Import `Breadcrumb` and `BreadcrumbItem` (or `Breadcrumb.Item`) from `@maple-design/ui-react/breadcrumb`, and its stylesheet from `@maple-design/ui-react/breadcrumb/style`.

### Breadcrumb Props

Render trails either declaratively with `Breadcrumb.Item` children or from a `routes` array. By default, the last item carries `aria-current="page"`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `routes` | Route records used to generate breadcrumb items and nested dropdown menus. | `BreadcrumbRoute[]` | - |
| `maxCount` | Maximum number of directly visible items before middle items collapse into an overflow indicator (`0` disables collapsing; minimum effective cap is `2`). | `number` | `0` |

### Breadcrumb Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `separator` | `ReactNode` | Custom separator rendered between items; defaults to `"/"`. |
| `itemRender` | `(scope: { route: BreadcrumbRoute; routes: BreadcrumbRoute[]; paths: string[] }) => ReactNode` | Custom renderer for each item or router link when using `routes`. |
| `moreIcon` | `(scope: BreadcrumbMoreIconSlotProps) => ReactNode` | Custom icon renderer for the collapsed middle-items indicator, receiving `{ omittedItems, count, start, end }`. |
| `children` | `ReactNode` | Declarative `Breadcrumb.Item` elements used when `routes` is omitted. |

### Breadcrumb Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onSelect` | `(route: BreadcrumbRoute, event: MouseEvent<HTMLElement>) => void` | Fired when an option is selected from a route dropdown menu; `route` preserves the original `label` and `path`. |

### Breadcrumb Methods

`ref` (`BreadcrumbInstance`) forwards to the root navigation `HTMLDivElement`.

### BreadcrumbItem Props

When a `Breadcrumb.Item` combines `href` with a dropdown (`droplist` or `dropdownContent`), it renders the primary link and a separate accessible menu trigger button side by side.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `href` | Link URL; renders the primary element as a native `<a>` tag. | `string` | - |
| `index` | Explicit zero-based item index (automatically supplied by `Breadcrumb`). | `number` | - |
| `droplist` | Dropdown route options attached to this item. | `BreadcrumbRoute[]` | - |
| `dropdownProps` | Extra props forwarded to the underlying `Menu` component. | `Omit<MenuProps, "children" \| "content">` | - |

### BreadcrumbItem Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `separator` | `ReactNode` | Per-item separator overriding the parent `Breadcrumb` `separator`. |
| `dropdownContent` | `ReactNode` | Custom dropdown menu content rendered inside the item's `Menu`. |
| `children` | `ReactNode` | Label or custom content of the breadcrumb item. |

### BreadcrumbItem Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onSelect` | `(route: BreadcrumbRoute, event: MouseEvent<HTMLElement>) => void` | Fired when a route from `droplist` is selected. |
| `onClick` | `(event: MouseEvent<HTMLElement>) => void` | Fired when the primary item element is clicked (ignored on the collapsed overflow placeholder). |

### BreadcrumbItem Methods

`ref` (`BreadcrumbItemInstance`) forwards to the primary item element (`HTMLAnchorElement`, `HTMLButtonElement`, or `HTMLDivElement`).

## Types

```ts
import {
  BreadcrumbItem,
  Breadcrumb,
  type BreadcrumbInstance,
  type BreadcrumbItemInstance,
  type BreadcrumbItemProps,
  type BreadcrumbMoreIconSlotProps,
  type BreadcrumbProps,
  type BreadcrumbRoute,
} from '@maple-design/ui-react'
```

### BreadcrumbRoute

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `label` | Display label of the route (required). | `string` | - |
| `path` | Route path identifier (required). | `string` | - |
| `children` | Optional nested route options rendered as a dropdown menu. | `BreadcrumbRoute[]` | - |

## CSS Variables

Customize these CSS variables through [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-breadcrumb-background-color` | `transparent` | `background-color` |
| `--mp-breadcrumb-background-color-hover` | `var(--mp-sys-color-fill-subtle)` | `background-color` |
| `--mp-breadcrumb-dropdown-icon` | `var(--mp-breadcrumb-item-inactive-color)` | `color` |
| `--mp-breadcrumb-font-weight-active` | `400` | `font-weight` |
| `--mp-breadcrumb-icon-color` | `var(--mp-breadcrumb-item-inactive-color)` | `color` |
| `--mp-breadcrumb-item-color-active` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-breadcrumb-item-inactive-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-breadcrumb-item-separator-font-size` | `14px` | `font-size` |
| `--mp-breadcrumb-item-separator-margin` | `0 var(--mp-breadcrumb-margin-separator-horizontal)` | `margin` |
| `--mp-breadcrumb-link-text-color` | `var(--mp-breadcrumb-item-color-active)` | `color` |
| `--mp-breadcrumb-link-text-color-hover` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-breadcrumb-margin-dropdown-icon-left` | `4px` | `margin-inline-start` |
| `--mp-breadcrumb-margin-separator-horizontal` | `4px` | `margin` |
| `--mp-breadcrumb-padding-text-horizontal` | `8px` | `margin`, `margin-inline-end`, `padding` |
| `--mp-breadcrumb-separator-color` | `var(--mp-breadcrumb-item-inactive-color)` | `color` |
| `--mp-breadcrumb-separator-font-size` | `var(--mp-breadcrumb-item-separator-font-size)` | `font-size` |
| `--mp-breadcrumb-separator-margin` | `var(--mp-breadcrumb-item-separator-margin)` | `margin` |
| `--mp-breadcrumb-size-dropdown-icon` | `12px` | `font-size` |
| `--mp-breadcrumb-font-size` | `14px` | `font-size` |
| `--mp-breadcrumb-size-text-height` | `24px` | `line-height` |
| `--mp-breadcrumb-text-border-radius-hover` | `var(--mp-sys-radius-sm)` | `border-radius` |
| `--mp-breadcrumb-text-color` | `var(--mp-breadcrumb-item-inactive-color)` | `color` |
| `--mp-breadcrumb-text-color-active` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-breadcrumb-touch-target-size` | `44px` | `min-height`, `min-width` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-breadcrumb-icon-color: var(--mp-breadcrumb-item-inactive-color);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
