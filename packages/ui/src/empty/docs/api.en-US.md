## Empty API

Import `Empty` from `@maple-design/ui-react/empty` and its stylesheet from `@maple-design/ui-react/empty/style`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `description` | `string` | - | Plain-text description; falls back to the active locale's default empty message when `children` is omitted. |
| `showDescription` | `boolean` | `true` | Controls visibility of the description area. |
| `imageUrl` | `string` | - | Image URL rendered in the graphic slot (`image` takes precedence when provided). |
| `alt` | `string` | `""` | Alternative text for `imageUrl`. |
| `imageSize` | `"xs" \| "sm" \| "md" \| "lg" \| "xl" \| number \| string` | `"md"` | Graphic size accepting a preset size name, numeric pixel value, or CSS length. |
| `showIcon` | `boolean` | `true` | Controls visibility of the graphic/icon slot. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `image` | `ReactNode` | Custom graphic node replacing `imageUrl` and the built-in illustration. |
| `children` | `ReactNode` | Rich description content taking precedence over `description`. |
| `extra` | `ReactNode` | Recovery action content (such as refresh or reset buttons), remaining available even when `showDescription` or `showIcon` is `false`. |

### Ref

`ref` (`EmptyInstance`) forwards to the root native `HTMLDivElement`.
