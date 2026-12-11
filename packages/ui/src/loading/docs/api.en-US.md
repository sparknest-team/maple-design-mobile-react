## Loading API

Import `Loading` and `LoadingOverlay` from `@maple-design/ui-react/loading`, and its stylesheet from `@maple-design/ui-react/loading/style`.

### Loading Props

Used standalone without `children`, `Loading` renders the spinner directly. When wrapping `children`, `loading` toggles the overlay and `aria-busy` state while keeping the wrapped content mounted.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `loading` | `boolean` | `false` | Toggles the loading overlay when wrapping `children`. |
| `type` | `"circle" \| "wave" \| "cube" \| "rect" \| "disappear"` | `"circle"` | Built-in indicator animation style. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl" \| number` | `"md"` | Indicator size preset or pixel number. |
| `radius` | `string \| number` | - | Custom radius for the `"circle"` spinner. |
| `color` | `string` | - | Custom color for the indicator and tip label. |
| `hideIcon` | `boolean` | `false` | Hides the spinner graphic (combine with `tip` to display text only). |

### Loading Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `tip` | `ReactNode` | Loading label text or custom node displayed beside/below the indicator. |
| `icon` | `ReactNode` | Custom indicator graphic replacing the built-in `type` animation. |
| `children` | `ReactNode` | Wrapped content overlaid while `loading` is `true`. |

### Loading Ref

`ref` (`LoadingInstance`) forwards to the root native `HTMLDivElement`.

### LoadingOverlay Props

`LoadingOverlay` portals a loading mask onto an existing DOM `host`, setting `aria-busy="true"` while active and restoring the host's prior `aria-busy` attribute upon release. It also accepts `type`, `size`, `radius`, `color`, `hideIcon`, and `tip`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `host` | `HTMLElement \| null` | - | Target DOM element to cover with the overlay (required). |
| `loading` | `boolean` | `false` | Controls whether the overlay is active. |
| `fullscreen` | `boolean` | `false` | Covers the full viewport and locks document scrolling while active. |
| `background` | `string` | - | Custom overlay background color. |
