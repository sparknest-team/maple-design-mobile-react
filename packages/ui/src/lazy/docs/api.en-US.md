## API

Import `Lazy`, `useLazyRef`, and related types from `@maple-design/ui-react/lazy`.

### Lazy Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | - | Image URL to lazy-load (required). |
| `target` | `"background-image"` | - | Loads into `img.src` by default; pass `"background-image"` to apply `src` as the host element's CSS background image. |

### Lazy Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `(ref: (element: HTMLElement \| null) => void) => ReactNode` | Required render function receiving the callback `ref` to attach to the target element. |

### Hooks and Configuration

| API | Signature | Description |
| --- | --- | --- |
| `useLazyRef` | `<T extends HTMLElement = HTMLElement>(src: string, target?: "background-image") => (node: T \| null) => void` | Returns the same lazy-loading callback `ref` directly from a React hook. |
| `Lazy.configure` | `(options: LazyOptions) => void` | Configures global `loading`, `error`, `attempt` (including the initial request), `throttleWait`, `filter`, and listener `events`. |

### Types

| Type | Description |
| --- | --- |
| `LazyProps` | Props interface for `Lazy`. |
| `LazyOptions` | Global configuration options accepted by `Lazy.configure`. |
| `LazyInstance` | Component object type of `Lazy`. |
