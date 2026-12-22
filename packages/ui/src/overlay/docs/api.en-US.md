## API

Import `Overlay`, `OverlayProps` and `OverlayInstance` from `@maple-design/ui-react/overlay`, and load `@maple-design/ui-react/overlay/style` for styles. `Overlay` renders a backdrop and its content; for modal behavior such as initial focus, focus trapping and accessible dialog naming, use `Dialog` or provide those behaviors in the content.

### Overlay Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `open` | Controls overlay visibility. | `boolean` | `undefined` |
| `defaultOpen` | Initial visibility in uncontrolled mode. | `boolean` | `false` |
| `popupContainer` | Accepts a selector or element and defaults to the owning document's `body`. Pass `false` to render inline and include an initially open overlay in server-rendered HTML. | `string \| HTMLElement \| false` | - |
| `lockScroll` | Locks scrolling on the mounting container (or the owning document's `body` when inline) through the exit transition. | `boolean` | `true` |
| `unmountOnClose` | Unmounts content after closing; set `false` to retain content DOM after dismissal. | `boolean` | `true` |
| `overlayClosable` | Requests closure when a pointer click begins and ends on the active backdrop. | `boolean` | `true` |
| `escToClose` | Requests closure when an unconsumed Escape key reaches the top layer. | `boolean` | `true` |
| `zIndex` | Overrides the computed stacking level. | `number` | - |
| `dir` | Overrides the inherited reading direction. | `'ltr' \| 'rtl'` | - |

### Overlay Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered above the backdrop. |

### Overlay Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Receives `false` when backdrop clicks or Escape request dismissal. |
| `onClick` | `(event: MouseEvent) => void` | Receives the native `MouseEvent` when a pointer click begins on the active backdrop. |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | Invoked when an unconsumed Escape key reaches the top layer. |
| `onOpen` | `() => void` | Fired when the enter transition begins. |
| `onOpened` | `() => void` | Fired when the enter transition finishes. |
| `onClose` | `() => void` | Fired when the exit transition begins. |
| `onClosed` | `() => void` | Fired when the exit transition finishes. |

### Overlay Methods

`ref` exposes `OverlayInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `isTopLayer` | `(event?: Event) => boolean` | Checks whether this overlay is the top layer and whether an optional event belongs to it. |

## Types

```ts
import {
  Overlay,
  type OverlayInstance,
  type OverlayProps,
} from '@maple-design/ui-react'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-overlay-animation-duration` | `var(--mp-sys-motion-duration-slow)` | `transition` |
| `--mp-overlay-background-color` | `var(--mp-sys-color-scrim)` | `background`, `background-color` |
| `--mp-overlay-content-z-index` | `var(--mp-sys-layer-raised)` | `z-index` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-overlay-background-color: var(--mp-sys-color-scrim);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Reduced motion

Built-in CSS transitions follow `prefers-reduced-motion: reduce`. Removing transitions does not change final visibility, selected/expanded state or event semantics. Applications control custom animations inside slots.
