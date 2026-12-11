## Card API

Import `Card` and its types from `@maple-design/ui-react/card`, and its stylesheet from `@maple-design/ui-react/card/style`. Native root `div` attributes can be combined with the props below.

### Props

In `direction="column"` layout, control floating expansion via `floating`. After a mounted `Card` moves into a same-origin `iframe`, pressing `Escape` inside the panel closes it immediately. Name the expanded dialog with `aria-labelledby` (`ariaLabelledby`) when using a custom visible heading, or rely on a plain-text `title` or `aria-label` (`ariaLabel`) when no custom `header` is supplied.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "outline" \| "tonal"` | `"outline"` | Visual card surface variant. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Content density and spacing scale. |
| `direction` | `"column" \| "row" \| "row-reverse"` | `"column"` | Layout axis for cover and body content. |
| `footerAlign` | `"start" \| "center" \| "end"` | `"end"` | Horizontal alignment of footer content relative to reading direction. |
| `hoverable` | `boolean` | `false` | Enables hover visual feedback. |
| `ripple` | `boolean` | `false` | Enables pointer ripple feedback. |
| `elevation` | `boolean \| number` | `0` | Shadow elevation (`0`–`24`) for the `"default"` variant; `true` selects level `1`. |
| `headingLevel` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | - | Renders `title` as a native heading (`<h1>`–`<h6>`); uses a `<span>` when omitted. |
| `titleStyle` | `CSSProperties` | - | Inline styles applied to the title element. |
| `topDivider` | `boolean` | `false` | Shows a divider above the body section. |
| `bottomDivider` | `boolean` | `false` | Shows a divider below the body section. |
| `imageSrc` | `string` | - | Built-in cover image URL (`cover` takes precedence when provided). |
| `imageAlt` | `string` | - | Alternative text for `imageSrc`; pass descriptive text for informative images or `""` for decorative images. |
| `imageFit` | `"fill" \| "contain" \| "cover" \| "none" \| "scale-down"` | `"cover"` | CSS `object-fit` mode for the built-in cover image. |
| `imageWidth` | `string \| number` | - | Width of the built-in cover image. |
| `imageHeight` | `string \| number` | - | Height of the built-in cover image. |
| `floating` | `boolean` | `false` | Controlled expanded floating state (available in `"column"` direction). |
| `floatingDuration` | `number` | `250` | Floating expansion and collapse transition duration in milliseconds. |
| `ariaLabel` | `string` | - | Accessible name for the expanded floating panel (alias of `aria-label`). |
| `ariaLabelledby` | `string` | - | ID reference naming the expanded floating panel (alias of `aria-labelledby`). |
| `closeButtonAriaLabel` | `string` | - | Accessible name for the default floating close button. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Primary heading content. |
| `subtitle` | `ReactNode` | Secondary subtitle content in the heading area. |
| `description` | `ReactNode` | Supporting description content in the heading area. |
| `titleAction` | `ReactNode` | Trailing action node in the heading area. |
| `header` | `ReactNode` | Custom header node replacing the default heading composition. |
| `cover` | `ReactNode` | Custom cover node taking precedence over `imageSrc`. |
| `children` | `ReactNode` | Main card body content. |
| `footer` | `ReactNode` | Footer content rendered at the bottom of the card. |
| `floatingContent` | `ReactNode` | Additional body content displayed while the floating panel is expanded. |
| `closeButton` | `ReactNode \| ((close: () => void) => ReactNode)` | Custom close control for the floating panel. A render function receives `close()`; a retained `close` callback invokes the latest handler and becomes inactive while the card is hidden by React `Activity` or unmounted. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onFloatingChange` | `(value: boolean) => void` | Fired with `false` when the floating panel requests closure so the caller can update `floating`. |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Fired for clicks inside the card's DOM; portal buttons mounted into outside containers keep their own click handlers. |

### Ref

`ref` (`CardInstance`) forwards to the root native `HTMLDivElement`.
