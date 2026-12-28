## API

Import `Timeline` (with `Timeline.Item`), named export `TimelineItem`, and types `TimelineProps`, `TimelineItemProps`, `TimelineInstance`, `TimelineItemInstance` from `@maple-design/ui-react/timeline`, and load its stylesheet from `@maple-design/ui-react/timeline/style`.

### Timeline Props

`Timeline`'s `ref` (typed as `TimelineInstance`) points to the root list `HTMLDivElement`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `orientation` | Main-axis orientation of the timeline. | `'vertical' \| 'horizontal'` | `'vertical'` |
| `mode` | Places item content on one side of the axis or alternates sides. | `'left' \| 'right' \| 'top' \| 'bottom' \| 'alternate'` | `'left'` |
| `reverse` | Visually reverses the display order of timeline items. | `boolean` | `false` |
| `labelPosition` | Places item `label` content on the same side as body content or across the axis. | `'same' \| 'relative'` | `'same'` |
| `pending` | Appends a trailing pending item, optionally supplying its text string. | `boolean \| string` | - |

### Timeline Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Declarative `Timeline.Item` (or `TimelineItem`) elements. |
| `pendingContent` | `ReactNode` | Custom body content for the trailing `pending` item. |
| `dot` | `ReactNode` | Custom indicator replacing the default spinner dot on the `pending` item. |

### TimelineItem Props

`Timeline.Item` (`TimelineItem`) represents one event along the timeline. Its `ref` (typed as `TimelineItemInstance`) points to the item `HTMLDivElement`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `dotColor` | Custom dot color (sets background on `'solid'` dots and border color on `'hollow'` dots). | `string` | - |
| `dotType` | Built-in dot indicator style. | `'solid' \| 'hollow'` | `'solid'` |
| `lineColor` | Custom color for the connecting line segment. | `string` | - |
| `lineType` | Border line style for the connecting line segment. | `'solid' \| 'dashed' \| 'dotted'` | `'solid'` |
| `contentPlacement` | Overrides the content side for this item in `mode="alternate"` (`'left' \| 'right'` when vertical, `'top' \| 'bottom'` when horizontal). | `'left' \| 'right' \| 'top' \| 'bottom'` | - |

### TimelineItem Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Event body content. |
| `label` | `ReactNode` | Timestamp or concise item label. |
| `dot` | `ReactNode` | Custom dot or icon node placed on the axis. |

## Types

```ts
import {
  TimelineItem,
  Timeline,
  type TimelineDotType,
  type TimelineInstance,
  type TimelineItemContentPlacement,
  type TimelineItemInstance,
  type TimelineItemProps,
  type TimelineItemSlots,
  type TimelineLabelPosition,
  type TimelineLineType,
  type TimelineMode,
  type TimelineProps,
  type TimelineSlots,
} from '@maple-design/ui-react'
```

```ts
export type TimelineItemContentPlacement = "left" | "right" | "top" | "bottom"
export type TimelineMode = TimelineItemContentPlacement | "alternate"
export type TimelineLabelPosition = "relative" | "same"
export type TimelineDotType = "hollow" | "solid"
export type TimelineLineType = "solid" | "dashed" | "dotted"
export type TimelineInstance = HTMLDivElement
export type TimelineItemInstance = HTMLDivElement
```

## Reading direction and keyboard interaction

`Timeline` inherits its container's reading direction, ordering horizontal (`orientation="horizontal"`) nodes and connectors along LTR or RTL. `reverse` independently controls visual reversal; changing reading direction neither mutates item order nor toggles `reverse` automatically.

In vertical layouts, explicit `mode="left"` / `mode="right"` values and item-level `contentPlacement` sides retain their physical meaning, while `mode="alternate"` continues alternating across both sides. Item labels and custom content inherit text direction normally.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-timeline-alternate-horizontal-min-height` | `200px` | `min-height` |
| `--mp-timeline-content-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-timeline-dot-background-color` | `var(--mp-primary-6)` | `background-color`, `border`, `color` |
| `--mp-timeline-dot-background-color-hollow` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-timeline-dot-border-radius` | `50%` | `border-radius` |
| `--mp-timeline-dot-border-width-hollow` | `2px` | `border` |
| `--mp-timeline-dot-width` | `6px` | `bottom`, `height`, `inset-inline-start`, `left`, `margin-left`, `margin-top`, `padding-bottom`, `padding-left`, `padding-right`, `padding-top`, `top`, `width` |
| `--mp-timeline-content-font-size` | `var(--mp-font-size-md)` | `bottom`, `font-size`, `height`, `line-height`, `top` |
| `--mp-timeline-label-font-size` | `var(--mp-font-size-sm)` | `font-size` |
| `--mp-timeline-horizontal-dot-content-height` | `6px` | `height`, `line-height` |
| `--mp-timeline-horizontal-margin-content-spacing` | `16px` | `margin-bottom`, `margin-top`, `padding-bottom`, `padding-top` |
| `--mp-timeline-horizontal-margin-line-left` | `6px` | `inset-inline-start` |
| `--mp-timeline-horizontal-margin-line-right` | `4px` | `inset-inline-end` |
| `--mp-timeline-item-min-height` | `78px` | `min-height` |
| `--mp-timeline-label-relative-horizontal-margin` | `52px` | `margin-bottom`, `margin-top` |
| `--mp-timeline-label-relative-margin` | `100px` | `margin-left`, `margin-right` |
| `--mp-timeline-label-relative-max-width` | `100px` | `max-width` |
| `--mp-timeline-label-text-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-timeline-line-background-color` | `var(--mp-sys-color-border-default)` | `border-color` |
| `--mp-timeline-size-line-width` | `1px` | `border-left-width`, `border-top-width`, `height`, `width` |
| `--mp-timeline-vertical-margin-content-bottom` | `4px` | `margin-bottom` |
| `--mp-timeline-vertical-margin-content-left` | `16px` | `margin-left`, `margin-right`, `padding-left`, `padding-right` |
| `--mp-timeline-vertical-margin-line-bottom` | `4px` | `bottom` |
| `--mp-timeline-vertical-margin-line-top` | `4px` | `top` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-timeline-content-text-color: var(--mp-sys-color-content-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
