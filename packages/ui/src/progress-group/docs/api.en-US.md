## API

Import `ProgressGroup`, `ProgressGroupProps`, `ProgressGroupItem` and `ProgressGroupInstance` from `@maple-design/ui-react/progress-group`. The stylesheet is `@maple-design/ui-react/progress-group/style`.

### ProgressGroup Props

Name the progress group with `ariaLabel`, `aria-label` or `aria-labelledby`; individual segments use their item `label`. Each `ProgressGroupItem` record accepts `label`, `value`, `color`, `icon`, `slot`, `class` and `tip`; drawn segments clip to `max` capacity while item descriptions retain their logical values. Hovering or focusing a visible segment opens its tooltip when enabled, and pressing Escape dismisses it.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `items` | Segment records rendered in the group. | `readonly ProgressGroupItem[]` | `[]` |
| `max` | Total capacity of the progress group. | `number` | `100` |
| `mode` | Chooses between segmented bar and segmented ring layout. | `'line' \| 'circle'` | `'line'` |
| `orientation` | Layout orientation in `line` mode. | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `size` | Size scale for bar thickness and legend items. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `circleSize` | Outer diameter of the ring in `circle` mode. | `number \| string` | `120` |
| `strokeWidth` | Ring stroke width in `circle` mode. | `number` | `8` |
| `color` | Group fallback color; overridden by each item's `color`. | `string` | - |
| `showText` | Displays the summary total label. | `boolean` | `false` |
| `tooltip` | Shows a tooltip when hovering or focusing a visible segment. | `boolean` | `true` |
| `ariaLabel` | Accessible label applied to the group container. | `string` | - |

### ProgressGroup Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderText` | `(scope: { percent: number; value: number; max: number }) => ReactNode` | Customizes the summary display; the summary `percent` is capped at `100`. |
| `renderTooltip` | `(scope: { item: VisibleSegment; index: number; percent: number }) => ReactNode` | Customizes segment tooltip content; `item` includes `displayPercent` and `offset`. |
| `slots` | `Readonly<Record<string, ((scope: { item: NormalizedItem; index: number; percent: number }) => ReactNode) \| undefined>>` | Custom renderers for a whole legend item or its `leading`, `label` and `trailing` slots; uses `'item'` by default or the key named in `item.slot`. |

### ProgressGroup Methods

`ref` (typed as `ProgressGroupInstance`) points to the root `HTMLDivElement`.

## Types

```ts
import {
  ProgressGroup,
  type ProgressGroupInstance,
  type ProgressGroupItem,
  type ProgressGroupMode,
  type ProgressGroupOrientation,
  type ProgressGroupProps,
} from '@maple-design/ui-react'
```

```ts
export type ProgressGroupMode = "line" | "circle"
export type ProgressGroupOrientation = "horizontal" | "vertical"
export type ProgressGroupInstance = HTMLDivElement
```

## CSS Variables

Graphic markers default to system content-brand. Color precedence: item.color → component color → default. Check custom-color contrast; geometry tokens retain platform differences.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-progress-group-dot-size` | `var(--mp-sys-space-4)` | `height`, `width` |
| `--mp-progress-group-font-size` | `var(--mp-sys-font-size-sm)` | `font-size` |
| `--mp-progress-group-gap` | `var(--mp-sys-space-3)` | `gap` |
| `--mp-progress-group-item-gap` | `var(--mp-sys-space-2)` | `gap` |
| `--mp-progress-group-muted-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-progress-group-border-radius` | `9999px` | `border-radius`, `clip-path` |
| `--mp-progress-group-size-lg-thickness` | `12px` | `height`, `width` |
| `--mp-progress-group-size-md-thickness` | `8px` | `height`, `width` |
| `--mp-progress-group-size-sm-thickness` | `4px` | `height`, `width` |
| `--mp-progress-group-size-xl-thickness` | `16px` | `height`, `width` |
| `--mp-progress-group-size-xs-thickness` | `2px` | `height`, `width` |
| `--mp-progress-group-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-progress-group-text-font-weight` | `var(--mp-sys-font-weight-medium)` | `font-weight` |
| `--mp-progress-group-tooltip-background-color` | `var(--mp-sys-color-surface-tooltip)` | `background` |
| `--mp-progress-group-tooltip-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-progress-group-tooltip-duration` | `var(--mp-sys-motion-duration-fast)` | `animation` |
| `--mp-progress-group-tooltip-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-progress-group-tooltip-line-height` | `1.4` | `line-height` |
| `--mp-progress-group-tooltip-max-width` | `240px` | `max-width` |
| `--mp-progress-group-tooltip-offset` | `var(--mp-sys-space-4)` | `bottom`, `height`, `inset-inline-start`, `width` |
| `--mp-progress-group-tooltip-padding` | `5px var(--mp-sys-space-4)` | `padding` |
| `--mp-progress-group-tooltip-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-progress-group-track-color` | `var(--mp-sys-color-state-hover)` | `background`, `stroke` |
| `--mp-progress-group-transition-duration` | `var(--mp-sys-motion-duration-standard)` | `animation`, `transition` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-progress-group-dot-size: var(--mp-sys-space-4);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
