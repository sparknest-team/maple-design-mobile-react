## InfiniteScroll API

Import `InfiniteScroll`, `InfiniteScrollProps`, and `InfiniteScrollInstance` from `@maple-design/ui-react/infinite-scroll`, and its stylesheet from `@maple-design/ui-react/infinite-scroll/style`.

### Props

Starting a load or retry first reports `"loading"` via `onStatusChange`; synchronously disabling or unmounting the component inside that callback cancels the request. Once the async request settles, update `status` to `"idle"`, `"error"`, or `"finished"`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `"idle" \| "loading" \| "error" \| "finished"` | `"idle"` | Current infinite-scroll lifecycle state. |
| `target` | `string \| HTMLElement` | - | Scroll container element or CSS selector; across React re-renders, the listener automatically follows whichever element the selector matches. |
| `bottomOffset` | `number \| string` | `0` | Distance in pixels from the bottom edge at which loading triggers. |
| `immediate` | `boolean` | `true` | Evaluates the initial scroll position on mount to load immediately if needed. |
| `disabled` | `boolean` | `false` | Pauses both automatic loading and retry actions. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Scrollable list items. |
| `loading` | `ReactNode` | Custom footer rendered while `status="loading"`. |
| `finished` | `ReactNode` | Custom footer rendered when `status="finished"`. |
| `error` | `ReactNode \| ((retry: () => void) => ReactNode)` | Custom footer rendered when `status="error"`; a render function receives the `retry` trigger. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onStatusChange` | `(value: "idle" \| "loading" \| "error" \| "finished") => void` | Fired with `"loading"` when a load or retry begins. |
| `onLoad` | `() => void` | Fired from `"idle"` when the scroll threshold is reached to fetch the next page. |
| `onRetry` | `() => void` | Fired from `"error"` when the user or caller triggers a retry. |

### Instance Methods

Access `InfiniteScrollInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `check` | `() => void` | Re-evaluates the current scroll position against `bottomOffset`. |
| `retry` | `() => void` | Initiates a retry when `status` is `"error"`. |
