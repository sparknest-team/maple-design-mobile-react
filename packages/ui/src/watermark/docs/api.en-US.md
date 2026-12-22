## API

Import `Watermark` and types `WatermarkProps`, `WatermarkInstance`, `WatermarkFont`, `WatermarkError` from `@maple-design/ui-react/watermark`, and load `@maple-design/ui-react/watermark/style` when importing styles per component. `Watermark` places a decorative, pointer-transparent layer over its children, and the root `div` forwards remaining native HTML attributes.

### Watermark Props

`WatermarkFont` configures `color` (falls back to `--mp-watermark-content-color` when omitted), `fontFamily` (defaults to `'sans-serif'`), `fontStyle`, `fontWeight`, `fontSize` (defaults to `16`), `textAlign` (defaults to `'center'`) and `lineHeight` (defaults to `Math.round(fontSize * 1.4)`).

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `content` | Single-line string or array of text lines; also serves as fallback text if `image` fails to load. | `string \| string[]` | - |
| `image` | Watermark image URL; takes priority over `content` when both are supplied. | `string` | - |
| `width` | Mark width in pixels; derived automatically from text or image dimensions when omitted. | `number` | - |
| `height` | Mark height in pixels; derived automatically from text or image dimensions when omitted. | `number` | - |
| `gap` | Horizontal and vertical pixel spacing `[gapX, gapY]` between marks. | `[number, number]` | `[90, 90]` |
| `offset` | Horizontal and vertical starting pixel offset. | `[number, number]` | `[gapX / 2, gapY / 2]` |
| `rotate` | Rotation angle in degrees. | `number` | `-22` |
| `alpha` | Layer opacity between `0` and `1`. | `number` | `1` |
| `grayscale` | Renders image watermarks in grayscale. | `boolean` | `false` |
| `font` | Typography settings for text watermarks. | `WatermarkFont` | - |
| `zIndex` | `z-index` of the watermark overlay layer. | `number` | `6` |
| `repeat` | Tiles the watermark across the host surface. | `boolean` | `true` |
| `staggered` | Offsets alternating rows in a staggered grid. | `boolean` | `true` |
| `fullscreen` | Mounts a viewport-sized watermark layer on the owning document's `body`. | `boolean` | `false` |
| `antiTamper` | Restores the watermark layer automatically if removed or if its observed attributes are mutated. | `boolean` | `true` |

### Watermark Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered beneath the watermark layer. |

### Watermark Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onError` | `(payload: WatermarkError) => void` | Fired when image loading or canvas rendering fails, receiving `{ source: 'image' \| 'canvas', error }`. |

### Watermark Methods

`ref` exposes `WatermarkInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `redraw` | `() => Promise<void>` | Redraws the watermark tile from the current props and CSS variables. |

## Types

```ts
import {
  Watermark,
  type WatermarkError,
  type WatermarkExpose,
  type WatermarkFont,
  type WatermarkInstance,
  type WatermarkProps,
} from '@maple-design/ui-react'
```

```ts
export type WatermarkInstance = WatermarkExpose
```

## CSS Variables

The watermark reads its color from the computed CSS variable and redraws when a `class` or `style` change on the component or its current ancestors changes that color. Call `redraw()` after changes that cannot be observed, such as CSSOM or media query changes, or after moving it to a new ancestor. `anti-tamper` restores removal and class/style changes to the managed layer; it is not a security boundary.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-watermark-content-color` | `rgba(0, 0, 0, 0.15)` | Component styling |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-watermark-content-color: rgba(0, 0, 0, 0.15);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
