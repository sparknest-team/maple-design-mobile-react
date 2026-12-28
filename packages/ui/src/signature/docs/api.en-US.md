## API

Import `Signature`, `SignatureProps`, `SignatureInstance` and `signatureProps` from `@maple-design/ui-react/signature`, and load `@maple-design/ui-react/signature/style` for component styles.

### Signature Props

Each stroke is owned by the touch contact that initiated it; lifting that contact or cancelling the stroke fires `onEnd` once (which reports interaction completion — call `confirm()` separately to export ink). When an active pad is suspended by React `Activity`, the active stroke ends while preserving previously drawn ink, and a fresh touch begins the next stroke; calling `reset()` on a saved instance while suspended clears the canvas before accepting new strokes upon resume.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `lineWidth` | Stroke line width. | `number \| string` | `2` |
| `strokeStyle` | Stroke color. | `string` | `'currentColor'` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `dataUrlType` | Image format exported by `confirm()`: `'png'` preserves transparency, while `'jpg'` composites over a white background. | `'png' \| 'jpg'` | `'png'` |

### Signature Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onStart` | `() => void` | Fired when a touch contact begins a stroke. |
| `onSigning` | `() => void` | Fired while drawing along an active stroke. |
| `onEnd` | `() => void` | Fired once when the owning contact lifts, the stroke is cancelled, or `reset()` interrupts an active stroke. |

### Signature Methods

`ref` exposes `SignatureInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `reset` | `() => void` | Clears the signature canvas; if a stroke is active, clears the canvas before `onEnd` runs. |
| `confirm` | `() => string \| undefined` | Exports the signature as a data URL; returns `''` for a blank canvas, or `undefined` if the canvas is unavailable. |

## Types

```ts
import {
  Signature,
  type SignatureInstance,
  type SignatureProps,
} from '@maple-design/ui-react'
```

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-signature-background-color` | `var(--mp-sys-color-fill-default)` | `background` |
| `--mp-signature-border-color` | `transparent` | `border` |
| `--mp-signature-border-radius` | `4px` | `border-radius` |
| `--mp-signature-error-color` | `var(--mp-sys-color-status-danger)` | Component styling |
| `--mp-signature-height` | `200px` | `height` |
| `--mp-signature-status-danger-color` | `var(--mp-sys-color-status-danger)` | `background`, `border-color` |
| `--mp-signature-status-info-color` | `var(--mp-sys-color-status-info)` | `background`, `border-color` |
| `--mp-signature-status-primary-color` | `var(--mp-sys-color-action-primary)` | `background`, `border-color` |
| `--mp-signature-status-secondary-color` | `var(--mp-sys-color-content-secondary)` | `background`, `border-color` |
| `--mp-signature-status-success-color` | `var(--mp-sys-color-status-success)` | `background`, `border-color` |
| `--mp-signature-status-tertiary-color` | `var(--mp-sys-color-content-tertiary)` | `background`, `border-color` |
| `--mp-signature-status-warning-color` | `var(--mp-sys-color-status-warning)` | `background`, `border-color` |
| `--mp-signature-stroke-color` | `#333` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-signature-background-color: var(--mp-sys-color-fill-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
