## Ellipsis API

Import `Ellipsis` from `@maple-design/ui-react/ellipsis` and its stylesheet from `@maple-design/ui-react/ellipsis/style`.

### Props

Tooltip content resolves from `tooltipContent` first, then `tooltip.content`, and finally `children`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `lineClamp` | `number \| string` | - | Maximum number of lines before clamping (finite number `>= 1`); defaults to single-line truncation when omitted. |
| `expandTrigger` | `"click"` | - | Set to `"click"` to toggle expansion via pointer click, `Enter`, or `Space`. |
| `expand` | `boolean` | - | Controlled expanded state. |
| `defaultExpand` | `boolean` | `false` | Initial expanded state in uncontrolled mode. |
| `tooltip` | `boolean \| Omit<TooltipProps, "children">` | `true` | Enables the tooltip (`false` disables it; an object forwards `Tooltip` options). |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Truncated text or inline content. |
| `tooltipContent` | `ReactNode` | Custom content rendered inside the tooltip, taking precedence over `tooltip.content` and `children`. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onExpandChange` | `(expanded: boolean) => void` | Fired with the requested expanded boolean when toggled via `expandTrigger="click"`. |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Fired on clicks targeting the ellipsis container; calling `event.preventDefault()` suppresses toggling. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | Fired on keydown; calling `event.preventDefault()` suppresses `Enter`/`Space` toggling. |

### Ref

`ref` (`EllipsisInstance`) forwards to the root native `HTMLDivElement`.
