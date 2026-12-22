## API

Import `SwipeCell` along with `SwipeCellProps`, `SwipeCellSide`, `SwipeCellPosition`, `SwipeCellBeforeCloseArgs` and `SwipeCellInstance` from `@maple-design/ui-react/swipe-cell`. Load `@maple-design/ui-react/swipe-cell/style` for on-demand styles.

### SwipeCell Props

The touch contact that initiates a swipe owns its completion; ending or cancelling any other contact leaves the active swipe uninterrupted.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `name` | Cell identifier passed to `onOpen`, `onClose` and `beforeClose`. | `string \| number` | `''` |
| `leftWidth` | Physical left action area width in pixels (number or numeric string), or `'auto'` to measure content. | `number \| string` | `'auto'` |
| `rightWidth` | Physical right action area width in pixels (number or numeric string), or `'auto'` to measure content. | `number \| string` | `'auto'` |
| `loading` | Suspends opening and closing while `true`. | `boolean` | `false` |
| `disabled` | Inhibits horizontal swipe gestures. | `boolean` | `false` |
| `stopPropagation` | Stops bubbling of handled horizontal touchmove events. | `boolean` | `false` |
| `beforeClose` | Close guard receiving `{ name, position, event }`; return `false` or a Promise resolving to `false` to prevent closing. | `(args: SwipeCellBeforeCloseArgs) => boolean \| void \| Promise<boolean \| void>` | - |

### SwipeCell Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Main cell body content. |
| `left` | `ReactNode` | Action area content revealed on the physical left side. |
| `right` | `ReactNode` | Action area content revealed on the physical right side. |

### SwipeCell Events

`SwipeCellSide` is `'left' | 'right'`; `SwipeCellPosition` is `'left' | 'right' | 'cell' | 'outside'`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(position: SwipeCellPosition) => void` | Reports clicks on the main `'cell'` or a physical action side. |
| `onOpen` | `(args: { name: string \| number; position: SwipeCellSide }) => void` | Fired when an action side finishes opening. |
| `onClose` | `(args: { name: string \| number; position: SwipeCellPosition }) => void` | Fired after closing is permitted and completed, with the cell `name` and closing `position`. |
| `onGuardError` | `(error: unknown, position: SwipeCellPosition) => void` | Fired when `beforeClose` throws or rejects, reporting the error and close `position`. |

### SwipeCell Methods

`ref` exposes `SwipeCellInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `(side: 'left' \| 'right') => void` | Programmatically opens the physical left or right action area. |
| `close` | `() => Promise<void>` | Requests closure through `beforeClose`. |

## Types

```ts
import {
  SwipeCell,
  type SwipeCellBeforeCloseArgs,
  type SwipeCellInstance,
  type SwipeCellPosition,
  type SwipeCellProps,
  type SwipeCellSide,
} from '@maple-design/ui-react'
```

```ts
export type SwipeCellSide = "left" | "right"
export type SwipeCellPosition = SwipeCellSide | "cell" | "outside"
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-swipe-cell-background-color` | `transparent` | `background` |
| `--mp-swipe-cell-transition` | `transform 0.2s ease` | `transition` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-swipe-cell-background-color: transparent;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
