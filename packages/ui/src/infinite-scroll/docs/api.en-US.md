## API

Import `InfiniteScroll`, `InfiniteScrollProps`, and `InfiniteScrollInstance` from `@maple-design/ui-react/infinite-scroll`, and its stylesheet from `@maple-design/ui-react/infinite-scroll/style`.

### InfiniteScroll Props

Starting a load or retry first reports `"loading"` via `onStatusChange`; synchronously disabling or unmounting the component inside that callback cancels the request. Once the async request settles, update `status` to `"idle"`, `"error"`, or `"finished"`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `status` | Current infinite-scroll lifecycle state. | `"idle" \| "loading" \| "error" \| "finished"` | `"idle"` |
| `target` | Scroll container element or CSS selector; across React re-renders, the listener automatically follows whichever element the selector matches. | `string \| HTMLElement` | - |
| `bottomOffset` | Distance in pixels from the bottom edge at which loading triggers. | `number \| string` | `0` |
| `immediate` | Evaluates the initial scroll position on mount to load immediately if needed. | `boolean` | `true` |
| `disabled` | Pauses both automatic loading and retry actions. | `boolean` | `false` |

### InfiniteScroll Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Scrollable list items. |
| `loading` | `ReactNode` | Custom footer rendered while `status="loading"`. |
| `finished` | `ReactNode` | Custom footer rendered when `status="finished"`. |
| `error` | `ReactNode \| ((retry: () => void) => ReactNode)` | Custom footer rendered when `status="error"`; a render function receives the `retry` trigger. |

### InfiniteScroll Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onStatusChange` | `(value: "idle" \| "loading" \| "error" \| "finished") => void` | Fired with `"loading"` when a load or retry begins. |
| `onLoad` | `() => void` | Fired from `"idle"` when the scroll threshold is reached to fetch the next page. |
| `onRetry` | `() => void` | Fired from `"error"` when the user or caller triggers a retry. |

### InfiniteScroll Methods

Access `InfiniteScrollInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `check` | `() => void` | Re-evaluates the current scroll position against `bottomOffset`. |
| `retry` | `() => void` | Initiates a retry when `status` is `"error"`. |

## Types

```ts
import {
  InfiniteScroll,
  type InfiniteScrollExpose,
  type InfiniteScrollInstance,
  type InfiniteScrollProps,
  type InfiniteScrollStatus,
} from '@maple-design/ui-react'
```

```ts
export type InfiniteScrollStatus = "idle" | "loading" | "error" | "finished"
export type InfiniteScrollInstance = InfiniteScrollExpose
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-infinite-scroll-error-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-infinite-scroll-loading-gap` | `8px` | `gap` |
| `--mp-infinite-scroll-status-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-infinite-scroll-status-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-infinite-scroll-status-min-height` | `50px` | `min-height` |
| `--mp-infinite-scroll-status-padding` | `12px 0` | `padding` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-infinite-scroll-error-color: var(--mp-sys-color-content-danger);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
