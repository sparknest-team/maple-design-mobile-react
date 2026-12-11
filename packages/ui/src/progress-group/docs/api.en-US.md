## ProgressGroup API

Import `ProgressGroup`, `ProgressGroupProps`, `ProgressGroupItem` and `ProgressGroupInstance` from `@maple-design/ui-react/progress-group`. The stylesheet is `@maple-design/ui-react/progress-group/style`.

### Props

Name the progress group with `ariaLabel`, `aria-label` or `aria-labelledby`; individual segments use their item `label`. Each `ProgressGroupItem` record accepts `label`, `value`, `color`, `icon`, `slot`, `class` and `tip`; drawn segments clip to `max` capacity while item descriptions retain their logical values. Hovering or focusing a visible segment opens its tooltip when enabled, and pressing Escape dismisses it.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly ProgressGroupItem[]` | `[]` | Segment records rendered in the group. |
| `max` | `number` | `100` | Total capacity of the progress group. |
| `mode` | `'line' \| 'circle'` | `'line'` | Chooses between segmented bar and segmented ring layout. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout orientation in `line` mode. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Size scale for bar thickness and legend items. |
| `circleSize` | `number \| string` | `120` | Outer diameter of the ring in `circle` mode. |
| `strokeWidth` | `number` | `8` | Ring stroke width in `circle` mode. |
| `color` | `string` | - | Group fallback color; overridden by each item's `color`. |
| `showText` | `boolean` | `false` | Displays the summary total label. |
| `tooltip` | `boolean` | `true` | Shows a tooltip when hovering or focusing a visible segment. |
| `ariaLabel` | `string` | - | Accessible label applied to the group container. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderText` | `(scope: { percent: number; value: number; max: number }) => ReactNode` | Customizes the summary display; the summary `percent` is capped at `100`. |
| `renderTooltip` | `(scope: { item: VisibleSegment; index: number; percent: number }) => ReactNode` | Customizes segment tooltip content; `item` includes `displayPercent` and `offset`. |
| `slots` | `Readonly<Record<string, ((scope: { item: NormalizedItem; index: number; percent: number }) => ReactNode) \| undefined>>` | Custom renderers for a whole legend item or its `leading`, `label` and `trailing` slots; uses `'item'` by default or the key named in `item.slot`. |

### Ref

`ref` (typed as `ProgressGroupInstance`) points to the root `HTMLDivElement`.
