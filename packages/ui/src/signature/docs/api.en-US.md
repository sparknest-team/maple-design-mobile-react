## Signature API

Import `Signature`, `SignatureProps`, `SignatureInstance` and `signatureProps` from `@maple-design/ui-react/signature`, and load `@maple-design/ui-react/signature/style` for component styles.

### Props

Each stroke is owned by the touch contact that initiated it; lifting that contact or cancelling the stroke fires `onEnd` once (which reports interaction completion — call `confirm()` separately to export ink). When an active pad is suspended by React `Activity`, the active stroke ends while preserving previously drawn ink, and a fresh touch begins the next stroke; calling `reset()` on a saved instance while suspended clears the canvas before accepting new strokes upon resume.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `lineWidth` | `number \| string` | `2` | Stroke line width. |
| `strokeStyle` | `string` | `'currentColor'` | Stroke color. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `dataUrlType` | `'png' \| 'jpg'` | `'png'` | Image format exported by `confirm()`: `'png'` preserves transparency, while `'jpg'` composites over a white background. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onStart` | `() => void` | Fired when a touch contact begins a stroke. |
| `onSigning` | `() => void` | Fired while drawing along an active stroke. |
| `onEnd` | `() => void` | Fired once when the owning contact lifts, the stroke is cancelled, or `reset()` interrupts an active stroke. |

### Instance Methods

`ref` exposes `SignatureInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `reset` | `() => void` | Clears the signature canvas; if a stroke is active, clears the canvas before `onEnd` runs. |
| `confirm` | `() => string \| undefined` | Exports the signature as a data URL; returns `''` for a blank canvas, or `undefined` if the canvas is unavailable. |
