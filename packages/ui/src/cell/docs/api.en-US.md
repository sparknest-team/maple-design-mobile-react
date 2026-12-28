## API

Import `Cell` and its public types from `@maple-design/ui-react/cell`, and load `@maple-design/ui-react/cell/style` when using on-demand styles.

### Cell Props

Setting `role="button"` on the root element delegates activation directly to the root (combine with `tabIndex={0}` for keyboard focus). Otherwise, setting `clickable` (or enabling `ripple` while `clickable` is omitted) renders an internal focusable action surface activated by `Enter` and `Space`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `title` | Plain-text title; replaced by `children` when `children` is provided, while keeping the description area. | `string` | - |
| `description` | Plain-text description below the title; `descriptionContent` takes precedence when supplied. | `string` | - |
| `icon` | Registered icon name; `iconContent` takes precedence when supplied. | `string` | - |
| `iconClass` | Custom class name on the icon wrapper. | `string` | - |
| `titleClass` | Custom class name on the title wrapper. | `string` | - |
| `descriptionClass` | Custom class name on the description wrapper. | `string` | - |
| `extraClass` | Custom class name on the trailing extra wrapper. | `string` | - |
| `border` | Shows the bottom separator line. | `boolean` | `false` |
| `borderOffset` | Horizontal inset on both sides of the bottom separator; numbers are treated as pixels and CSS length strings are accepted. | `number \| string` | - |
| `clickable` | Enables the focusable main action surface; when omitted, `ripple` also enables it. | `boolean` | - |
| `ripple` | Enables touch/click ripple feedback. | `boolean` | `false` |
| `actionAriaLabel` | Accessible name for the internal action button; falls back to the root `aria-label`. | `string` | - |

### Cell Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom primary content replacing `title` while preserving the description area. |
| `descriptionContent` | `ReactNode` | Custom React description content taking precedence over `description`. |
| `iconContent` | `ReactNode` | Custom leading icon node taking precedence over `icon`. |
| `extra` | `ReactNode` | Trailing content rendered outside the main action area; stop click propagation if an embedded trailing control should act independently. |

### Cell Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Native root click handler; `Enter` and `Space` also trigger activation on the focusable main action. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | Runs before keyboard activation; call `event.preventDefault()` to suppress the synthesized click for that key press. |

### Cell Methods

`ref` (`CellInstance`) forwards to the root native `HTMLDivElement`.

## Types

```ts
import {
  Cell,
  type CellEmits,
  type CellInstance,
  type CellProps,
  type CellSlots,
} from '@maple-design/ui-react'
```

| Type | Description |
| --- | --- |
| `CellProps` | Props interface for `Cell`. |
| `CellSlots` | Custom content render prop subset for `Cell`. |
| `CellEmits` | Event signature map for `Cell`. |
| `CellInstance` | Root native `HTMLDivElement` ref type. |

## CSS Variables

Customize these CSS variables through [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-cell-border-color` | `var(--mp-sys-color-border-default)` | `border-bottom` |
| `--mp-cell-border-left` | `16px` | `left` |
| `--mp-cell-border-right` | `16px` | `right` |
| `--mp-cell-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-cell-description-color` | `rgba(0, 0, 0, 0.6)` | `color` |
| `--mp-cell-description-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-cell-description-margin-top` | `4px` | `margin-top` |
| `--mp-cell-extra-left` | `8px` | `margin-inline-start` |
| `--mp-cell-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-cell-icon-right` | `8px` | `margin-inline-end` |
| `--mp-cell-min-height` | `40px` | `min-height` |
| `--mp-cell-padding` | `10px 16px` | `padding` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-cell-border-color: var(--mp-sys-color-border-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
