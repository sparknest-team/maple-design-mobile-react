## API

Import `PageHeader` from `@maple-design/ui-react/page-header` and its stylesheet from `@maple-design/ui-react/page-header/style`.

### PageHeader Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `showBack` | Shows a native leading back button. | `boolean` | `false` |
| `backButtonAriaLabel` | Accessible name for the back button; falls back to the localized "Back" label when omitted. | `string` | - |

### PageHeader Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Main heading content; pass an explicit heading element (such as `<h1>`) when the page requires a document heading. |
| `subtitle` | `ReactNode` | Secondary subtitle content next to the title. |
| `avatar` | `ReactNode` | Leading avatar or emblem rendered before the title. |
| `extra` | `ReactNode` | Trailing action area on the heading row. |
| `back` | `ReactNode` | Custom icon rendered inside the back button when `showBack` is enabled. |
| `header` | `ReactNode` | Top row rendered above the heading, such as breadcrumb navigation. |
| `children` | `ReactNode` | Supporting body content rendered below the heading row. |
| `footer` | `ReactNode` | Bottom row for actions or tabs below the body content. |

### PageHeader Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onBack` | `(event: MouseEvent<HTMLButtonElement>) => void` | Fired with the activation event when the back button is clicked, letting the caller decide where to navigate. |

### PageHeader Methods

`ref` (typed as `PageHeaderInstance`) points to the outer page-header wrapper `HTMLDivElement`.

## Types

```ts
import {
  PageHeader,
  type PageHeaderInstance,
  type PageHeaderProps,
  type PageHeaderSlots,
} from '@maple-design/ui-react'
```

```ts
export type PageHeaderInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-page-header-back-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-page-header-back-background-color-hover` | `var(--mp-sys-color-state-hover)` | `background` |
| `--mp-page-header-back-hover-size` | `30px` | `height`, `width` |
| `--mp-page-header-back-size` | `22px` | `font-size` |
| `--mp-page-header-content-margin-top` | `16px` | `margin-top` |
| `--mp-page-header-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-page-header-footer-margin-top` | `16px` | `margin-top` |
| `--mp-page-header-item-gap` | `12px` | `margin-inline-start` |
| `--mp-page-header-row-gap` | `12px` | `margin-bottom` |
| `--mp-page-header-subtitle-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-page-header-title-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-page-header-title-font-size` | `var(--mp-font-size-lg)` | `font-size` |
| `--mp-page-header-title-font-weight` | `600` | `font-weight` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-page-header-back-color: var(--mp-sys-color-content-secondary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
