## Badge API

Import `Badge` from `@maple-design/ui-react/badge` and its stylesheet from `@maple-design/ui-react/badge/style`.

### Props

Omitting `content` renders a dot indicator by default. When neither `children` nor `description` is provided, a standalone badge automatically switches to the `inline` layout.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `string \| number` | - | Numeric count or text displayed inside the badge; omitting it selects dot mode by default. |
| `dot` | `boolean` | `false` | Forces dot indicator presentation even when `content` is provided. |
| `max` | `number` | `99` | Maximum numeric count before displaying `{max}+`; pass `0` to disable capping. |
| `show` | `boolean` | `true` | Controls whether the badge indicator is visible. |
| `showZero` | `boolean` | `false` | Displays the badge when `content` is numeric `0`. |
| `description` | `string` | - | Host text content used when `children` is not supplied. |
| `mode` | `"floating" \| "inline"` | `"floating"` | Layout mode (`"floating"` over a host corner or `"inline"` alongside content); standalone badges always render inline. |
| `position` | `"top-right" \| "top-left" \| "bottom-right" \| "bottom-left" \| "left" \| "right"` | `"top-right"` | Corner/side placement for `"floating"` badges. |
| `inlinePosition` | `"start" \| "end"` | `"end"` | Inline placement relative to the host content in `"inline"` mode. |
| `offsetX` | `number` | `0` | Horizontal offset in pixels for `"floating"` badges. |
| `offsetY` | `number` | `0` | Vertical offset in pixels. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Badge size. |
| `status` | `"info" \| "success" \| "warning" \| "danger" \| "default"` | `"danger"` | Semantic status color. |
| `variant` | `"default" \| "outline" \| "tonal"` | `"default"` | Visual variant (`"default"` filled, `"outline"` bordered, or `"tonal"` translucent soft fill). |
| `color` | `string` | - | Custom background color (border and default text color for `outline`; translucent soft fill and text color for `tonal`). |
| `textColor` | `string` | - | Custom indicator text color. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `badgeContent` | `ReactNode` | Custom indicator content replacing the built-in count or dot. |
| `children` | `ReactNode` | Host element wrapped by the badge, taking precedence over `description`. |

### Ref

`ref` (`BadgeInstance`) forwards to the root native `HTMLSpanElement`.
