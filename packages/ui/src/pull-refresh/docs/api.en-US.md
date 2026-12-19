## PullRefresh API

Import `PullRefresh` along with `PullRefreshProps`, `PullRefreshStatus` and `PullRefreshInstance` from `@maple-design/ui-react/pull-refresh`. Load `@maple-design/ui-react/pull-refresh/style` for on-demand styles.

### Props

A pull gesture tracks its initiating touch contact; other contacts ending or cancelling do not interrupt it, while a multi-touch move cancels the pull and releases the scroll lock. React `Activity` suspension cancels any queued refresh notification and releases the gesture's scroll lock; once visible again, a new gesture can request a refresh, and controlled callers complete requests by updating `value`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `boolean` | `undefined` | Controlled loading state; set `false` when refresh work finishes. |
| `defaultValue` | `boolean` | `false` | Initial loading state in uncontrolled mode. |
| `disabled` | `boolean` | `false` | Disables the pull-to-refresh gesture. |
| `target` | `string \| HTMLElement` | - | Scroll container selector or element; defaults to the nearest scrollable ancestor, falling back to its `Window`. |
| `animationDuration` | `number \| string` | `300` | Rebound transition duration in milliseconds. |
| `successDuration` | `number \| string` | `2000` | Duration in milliseconds for displaying the success indicator. |
| `bgColor` | `string` | - | Indicator background color in normal and loading states. |
| `color` | `string` | - | Indicator foreground color in normal and loading states. |
| `successBgColor` | `string` | - | Indicator background color in the success state. |
| `successColor` | `string` | - | Indicator foreground color in the success state. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered inside the pull-refresh surface. |

### Event Callbacks

A triggered pull invokes `onValueChange(true)` and `onChange(true)` in order before firing `onRefresh()`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(loading: boolean) => void` | First callback invoked when a pull triggers loading or loading resets. |
| `onChange` | `(loading: boolean) => void` | Invoked after `onValueChange` and before `onRefresh` when loading changes. |
| `onRefresh` | `() => void` | Reports a triggered pull gesture; in controlled mode, set `value` to `true` to accept it and `false` once finished. |

### Ref

`ref` (typed as `PullRefreshInstance`) points to the root `HTMLDivElement`.

### CSS Variables

| Variable | Description |
| --- | --- |
| `--mp-pull-refresh-size` | Circular indicator size. |
| `--mp-pull-refresh-icon-size` | Inner icon size. |
| `--mp-pull-refresh-background-color` | Default indicator background color. |
| `--mp-pull-refresh-color` | Normal and loading indicator foreground color. |
| `--mp-pull-refresh-success-color` | Success indicator foreground color. |
