## API

Import `Ellipsis` from `@maple-design/ui-react/ellipsis` and its stylesheet from `@maple-design/ui-react/ellipsis/style`.

### Ellipsis Props

Tooltip content resolves from `tooltipContent` first, then `tooltip.content`, and finally `children`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `lineClamp` | Maximum number of lines before clamping (finite number `>= 1`); defaults to single-line truncation when omitted. | `number \| string` | - |
| `expandTrigger` | Set to `"click"` to toggle expansion via pointer click, `Enter`, or `Space`. | `"click"` | - |
| `expand` | Controlled expanded state. | `boolean` | - |
| `defaultExpand` | Initial expanded state in uncontrolled mode. | `boolean` | `false` |
| `tooltip` | Enables the tooltip (`false` disables it; an object forwards `Tooltip` options). | `boolean \| Omit<TooltipProps, "children">` | `true` |

### Ellipsis Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Truncated text or inline content. |
| `tooltipContent` | `ReactNode` | Custom content rendered inside the tooltip, taking precedence over `tooltip.content` and `children`. |

### Ellipsis Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onExpandChange` | `(expanded: boolean) => void` | Fired with the requested expanded boolean when toggled via `expandTrigger="click"`. |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Fired on clicks targeting the ellipsis container; calling `event.preventDefault()` suppresses toggling. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | Fired on keydown; calling `event.preventDefault()` suppresses `Enter`/`Space` toggling. |

### Ellipsis Methods

`ref` (`EllipsisInstance`) forwards to the root native `HTMLDivElement`.

## Types

```ts
import {
  Ellipsis,
  type EllipsisExpandTrigger,
  type EllipsisInstance,
  type EllipsisProps,
} from '@maple-design/ui-react'
```

```ts
export type EllipsisExpandTrigger = "click"
export type EllipsisInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-ellipsis-focus-color` | `var(--mp-sys-color-action-primary)` | Component styling |
| `--mp-ellipsis-focus-offset` | `2px` | Component styling |
| `--mp-ellipsis-focus-width` | `2px` | Component styling |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-ellipsis-focus-color: var(--mp-sys-color-action-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
