## Watermark API

Import `Watermark` and types `WatermarkProps`, `WatermarkInstance`, `WatermarkFont`, `WatermarkError` from `@maple-design/ui-react/watermark`, and load `@maple-design/ui-react/watermark/style` when importing styles per component. `Watermark` places a decorative, pointer-transparent layer over its children, and the root `div` forwards remaining native HTML attributes.

### Props

`WatermarkFont` configures `color` (falls back to `--mp-watermark-content-color` when omitted), `fontFamily` (defaults to `'sans-serif'`), `fontStyle`, `fontWeight`, `fontSize` (defaults to `16`), `textAlign` (defaults to `'center'`) and `lineHeight` (defaults to `Math.round(fontSize * 1.4)`).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `string \| string[]` | - | Single-line string or array of text lines; also serves as fallback text if `image` fails to load. |
| `image` | `string` | - | Watermark image URL; takes priority over `content` when both are supplied. |
| `width` | `number` | - | Mark width in pixels; derived automatically from text or image dimensions when omitted. |
| `height` | `number` | - | Mark height in pixels; derived automatically from text or image dimensions when omitted. |
| `gap` | `[number, number]` | `[90, 90]` | Horizontal and vertical pixel spacing `[gapX, gapY]` between marks. |
| `offset` | `[number, number]` | `[gapX / 2, gapY / 2]` | Horizontal and vertical starting pixel offset. |
| `rotate` | `number` | `-22` | Rotation angle in degrees. |
| `alpha` | `number` | `1` | Layer opacity between `0` and `1`. |
| `grayscale` | `boolean` | `false` | Renders image watermarks in grayscale. |
| `font` | `WatermarkFont` | - | Typography settings for text watermarks. |
| `zIndex` | `number` | `6` | `z-index` of the watermark overlay layer. |
| `repeat` | `boolean` | `true` | Tiles the watermark across the host surface. |
| `staggered` | `boolean` | `true` | Offsets alternating rows in a staggered grid. |
| `fullscreen` | `boolean` | `false` | Mounts a viewport-sized watermark layer on the owning document's `body`. |
| `antiTamper` | `boolean` | `true` | Restores the watermark layer automatically if removed or if its observed attributes are mutated. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered beneath the watermark layer. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onError` | `(payload: WatermarkError) => void` | Fired when image loading or canvas rendering fails, receiving `{ source: 'image' \| 'canvas', error }`. |

### Instance Methods

`ref` exposes `WatermarkInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `redraw` | `() => Promise<void>` | Redraws the watermark tile from the current props and CSS variables. |
