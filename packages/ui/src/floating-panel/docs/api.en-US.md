## API

Import `FloatingPanel`, `FloatingPanelProps`, and `FloatingPanelInstance` from `@maple-design/ui-react/floating-panel`. Load `@maple-design/ui-react/floating-panel/style` for styles.

### FloatingPanel Props

In uncontrolled mode, each subsequent drag gesture starts from the snap height settled by the previous gesture.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled panel height in pixels. | `number` | - |
| `defaultValue` | Initial panel height in pixels in uncontrolled mode. | `number` | `100` |
| `anchors` | Snap anchor heights in pixels. | `readonly number[]` | - |
| `duration` | Snap rebound animation duration in milliseconds. | `number \| string` | `300` |
| `contentDraggable` | Allows drag gestures to start inside the scrollable content body as well as the header bar. | `boolean` | `true` |
| `elevation` | Shadow elevation level. | `boolean \| number` | `true` |
| `safeArea` | Applies bottom safe-area padding. | `boolean` | `false` |
| `popupContainer` | Portal mount target, or `false` to render in place. | `string \| HTMLElement \| false` | `"body"` |

### FloatingPanel Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `header` | `ReactNode` | Custom header content rendered in the drag handle bar. |
| `children` | `ReactNode` | Panel body content. |

### FloatingPanel Events

When the settled snap height changes, callbacks fire in the order `onValueChange` -> `onChange` -> `onHeightChange`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(height: number) => void` | Fired when the settled snap height changes. |
| `onChange` | `(height: number) => void` | Fired when the settled snap height changes. |
| `onHeightChange` | `(height: number) => void` | Fired when the settled snap height changes. |

### FloatingPanel Methods

`ref` (`FloatingPanelInstance`) forwards to the panel root native `HTMLDivElement`.

## Types

```ts
import {
  FloatingPanel,
  type FloatingPanelInstance,
  type FloatingPanelProps,
} from '@maple-design/ui-react'
```

```ts
export type FloatingPanelInstance = HTMLDivElement
```

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-floating-panel-backdrop-filter` | `var(--mp-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--mp-floating-panel-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color`, `box-shadow` |
| `--mp-floating-panel-border-color` | `var(--mp-sys-popup-border-color)` | `border-top` |
| `--mp-floating-panel-border-radius` | `var(--mp-sys-radius-lg)` | `border-top-left-radius`, `border-top-right-radius` |
| `--mp-floating-panel-border-top` | `none` | Component styling |
| `--mp-floating-panel-border-width` | `var(--mp-sys-popup-border-width)` | `border-top` |
| `--mp-floating-panel-box-shadow` | `var(--mp-sys-shadow-lg)` | `box-shadow` |
| `--mp-floating-panel-header-height` | `30px` | `height` |
| `--mp-floating-panel-toolbar-background-color` | `#ddd` | `background` |
| `--mp-floating-panel-toolbar-border-radius` | `10px` | `border-radius` |
| `--mp-floating-panel-toolbar-height` | `3px` | `height` |
| `--mp-floating-panel-toolbar-width` | `20px` | `width` |
| `--mp-floating-panel-transition-timing-function` | `cubic-bezier(0.18, 0.89, 0.32, 1.28)` | Component styling |
| `--mp-floating-panel-z-index` | `999` | `z-index` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-floating-panel-background-color: var(--mp-sys-color-surface-overlay);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
