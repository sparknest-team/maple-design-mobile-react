## NoticeBar API

Import `NoticeBar` along with `NoticeBarProps`, `NoticeBarStatus`, `NoticeBarVariant` and `NoticeBarInstance` from `@maple-design/ui-react/notice-bar`. Load `@maple-design/ui-react/notice-bar/style` for on-demand styles.

### Props

Reduced-motion system preferences (`prefers-reduced-motion`) disable marquee animation automatically. Remount the notice component if you need to show it again after built-in dismissal.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | - | Plain-text notice message; `children` takes precedence when both are provided. |
| `status` | `'info' \| 'success' \| 'warning' \| 'danger'` | `'warning'` | Semantic status color. |
| `variant` | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'tonal'` | Surface appearance variant. |
| `color` | `string` | - | Overrides text and icon color. |
| `background` | `string` | - | Overrides bar background color. |
| `closable` | `boolean` | `false` | Displays the built-in close button; custom `action` content takes precedence. |
| `scrollable` | `boolean` | `false` | Enables horizontal marquee scrolling. |
| `paused` | `boolean` | `false` | Pauses marquee scrolling at its current position. |
| `speed` | `number \| string` | `50` | Marquee scroll speed in pixels per second. |
| `delay` | `number \| string` | `1` | Initial marquee animation delay in seconds. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom notice content; takes precedence over `text`. |
| `icon` | `ReactNode` | Registered icon name or custom React node; defaults to `'info-circle'`, and an empty string `''` hides the icon. |
| `action` | `ReactNode` | Custom trailing action node; takes precedence over the `mode="closeable"` button. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClose` | `(event: MouseEvent<HTMLButtonElement>) => void` | Fired with the close-button click event when dismissed. |
| `onReplay` | `() => void` | Fired after each marquee animation cycle finishes. |

### Ref

`ref` (typed as `NoticeBarInstance`) points to the root `HTMLDivElement`.

### CSS Variables

| Variable | Description |
| --- | --- |
| `--mp-notice-bar-height` | Bar height. |
| `--mp-notice-bar-padding` | Bar padding. |
| `--mp-notice-bar-font-size` | Notice text font size. |
| `--mp-notice-bar-icon-size` | Leading and close icon size. |
| `--mp-notice-bar-icon-margin` | Leading icon spacing in LTR reading direction. |
| `--mp-notice-bar-icon-margin-rtl` | Leading icon spacing in RTL reading direction. |
| `--mp-notice-bar-close-margin` | Trailing close or action spacing in LTR reading direction. |
| `--mp-notice-bar-close-margin-rtl` | Trailing close or action spacing in RTL reading direction. |
| `--mp-notice-bar-info-color` | Text color for `info` notices. |
| `--mp-notice-bar-info-background-color` | Background color for `info` notices. |
| `--mp-notice-bar-success-color` | Text color for `success` notices. |
| `--mp-notice-bar-success-background-color` | Background color for `success` notices. |
| `--mp-notice-bar-warning-color` | Text color for `warning` notices. |
| `--mp-notice-bar-warning-background-color` | Background color for `warning` notices. |
| `--mp-notice-bar-danger-color` | Text color for `danger` notices. |
| `--mp-notice-bar-danger-background-color` | Background color for `danger` notices. |
