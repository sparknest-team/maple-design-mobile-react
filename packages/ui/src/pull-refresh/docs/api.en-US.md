## API

Import `PullRefresh` along with `PullRefreshProps`, `PullRefreshStatus` and `PullRefreshInstance` from `@maple-design/ui-react/pull-refresh`. Load `@maple-design/ui-react/pull-refresh/style` for on-demand styles.

### PullRefresh Props

A pull gesture tracks its initiating touch contact; other contacts ending or cancelling do not interrupt it, while a multi-touch move cancels the pull and releases the scroll lock. React `Activity` suspension cancels any queued refresh notification and releases the gesture's scroll lock; once visible again, a new gesture can request a refresh, and controlled callers complete requests by updating `value`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled loading state; set `false` when refresh work finishes. | `boolean` | `undefined` |
| `defaultValue` | Initial loading state in uncontrolled mode. | `boolean` | `false` |
| `disabled` | Disables the pull-to-refresh gesture. | `boolean` | `false` |
| `target` | Scroll container selector or element; defaults to the nearest scrollable ancestor, falling back to its `Window`. | `string \| HTMLElement` | - |
| `animationDuration` | Rebound transition duration in milliseconds. | `number \| string` | `300` |
| `successDuration` | Duration in milliseconds for displaying the success indicator. | `number \| string` | `2000` |
| `bgColor` | Indicator background color in normal and loading states. | `string` | - |
| `color` | Indicator foreground color in normal and loading states. | `string` | - |
| `successBgColor` | Indicator background color in the success state. | `string` | - |
| `successColor` | Indicator foreground color in the success state. | `string` | - |

### PullRefresh Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered inside the pull-refresh surface. |

### PullRefresh Events

A triggered pull invokes `onValueChange(true)` and `onChange(true)` in order before firing `onRefresh()`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(loading: boolean) => void` | First callback invoked when a pull triggers loading or loading resets. |
| `onChange` | `(loading: boolean) => void` | Invoked after `onValueChange` and before `onRefresh` when loading changes. |
| `onRefresh` | `() => void` | Reports a triggered pull gesture; in controlled mode, set `value` to `true` to accept it and `false` once finished. |

### PullRefresh Methods

`ref` (typed as `PullRefreshInstance`) points to the root `HTMLDivElement`.

## Types

```ts
import {
  PullRefresh,
  type PullRefreshInstance,
  type PullRefreshProps,
  type PullRefreshStatus,
} from '@maple-design/ui-react'
```

```ts
export type PullRefreshStatus = "default" | "pulling" | "loosing" | "loading" | "success"
export type PullRefreshInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-pull-refresh-background-color` | `#fff` | `background-color` |
| `--mp-pull-refresh-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-pull-refresh-icon-size` | `25px` | `font-size` |
| `--mp-pull-refresh-size` | `40px` | `height`, `width` |
| `--mp-pull-refresh-success-color` | `var(--mp-sys-color-content-success)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-pull-refresh-background-color: #fff;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
