## API

Import `Lazy`, `useLazyRef`, and related types from `@maple-design/ui-react/lazy`.

### Lazy Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `src` | Image URL to lazy-load (required). | `string` | - |
| `target` | Loads into `img.src` by default; pass `"background-image"` to apply `src` as the host element's CSS background image. | `"background-image"` | - |

### Lazy Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `(ref: (element: HTMLElement \| null) => void) => ReactNode` | Required render function receiving the callback `ref` to attach to the target element. |

### Lazy Hooks

| API | Signature | Description |
| --- | --- | --- |
| `useLazyRef` | `<T extends HTMLElement = HTMLElement>(src: string, target?: "background-image") => (node: T \| null) => void` | Returns the same lazy-loading callback `ref` directly from a React hook. |
| `Lazy.configure` | `(options: LazyOptions) => void` | Configures global `loading`, `error`, `attempt` (including the initial request), `throttleWait`, `filter`, and listener `events`. |

## Types

```ts
import {
  Lazy,
  useLazyRef,
  configureLazy,
  defaultLazyOptions,
  imageCache,
  PIXEL,
  type LazyContext,
  type LazyHTMLElement,
  type LazyInstance,
  type LazyOptions,
  type LazyProps,
  type LazyState,
} from '@maple-design/ui-react'
```

| Type | Description |
| --- | --- |
| `LazyProps` | Props interface for `Lazy`. |
| `LazyOptions` | Global configuration options accepted by `Lazy.configure`. |
| `LazyInstance` | Component object type of `Lazy`. |

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
