## API

Import the named `Fab` component and its types from `@maple-design/ui-react/fab`. Load `@maple-design/ui-react/fab/style` for on-demand styles.

### Fab Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `open` | Controlled visibility of the expanded action region. | `boolean` | - |
| `defaultOpen` | Initial action region visibility in uncontrolled mode. | `boolean` | `false` |
| `visible` | Shows or hides the entire FAB control while preserving mounted children. | `boolean` | `true` |
| `position` | Physical corner where the trigger docks. | `"top-left" \| "top-right" \| "bottom-left" \| "bottom-right"` | `"bottom-right"` |
| `placement` | Physical direction in which the action list expands. | `"top" \| "right" \| "bottom" \| "left"` | `"top"` |
| `fixed` | Uses `fixed` positioning (`false` switches to absolute positioning and disables dragging). | `boolean` | `true` |
| `drag` | Enables touch dragging or supplies `axis`, `attraction`, and `boundary` options (only active when `fixed` is `true`). | `boolean \| Pick<DragProps, "axis" \| "attraction" \| "boundary">` | `false` |
| `top` | Explicit top offset override (numbers are treated as pixels). | `number \| string` | - |
| `right` | Explicit right offset override (numbers are treated as pixels). | `number \| string` | - |
| `bottom` | Explicit bottom offset override (numbers are treated as pixels). | `number \| string` | - |
| `left` | Explicit left offset override (numbers are treated as pixels). | `number \| string` | - |
| `zIndex` | Stack level (`z-index`). | `number \| string` | `90` |
| `popupContainer` | Portal mount target. | `string \| HTMLElement \| false` | `"body"` |
| `safeArea` | Applies device safe-area insets at the chosen corner. | `boolean` | `false` |
| `trigger` | Interaction mode that toggles the action region. | `"click" \| "hover"` | `"click"` |
| `disabled` | Disables trigger activation. | `boolean` | `false` |
| `status` | Semantic color status of the trigger button. | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `"primary"` |
| `color` | Custom background color of the trigger button. | `string` | - |
| `elevation` | Shadow elevation of the trigger button. | `boolean \| number` | `true` |
| `closedIcon` | Registered icon name shown while closed. | `string` | `"plus"` |
| `openIcon` | Registered icon name shown while open. | `string` | `"close"` |
| `closedIconSize` | Icon size while closed. | `number \| string` | - |
| `openIconSize` | Icon size while open. | `number \| string` | - |

### Fab Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Action items rendered inside the expandable action region. |
| `renderTrigger` | `(scope: { open: boolean; triggerProps: FabTriggerProps }) => ReactNode` | Custom trigger renderer; spread `scope.triggerProps` onto the rendered trigger button. |

### Fab Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(open: boolean, event: MouseEvent<HTMLDivElement>) => void` | Fired on trigger click with the requested `open` state and click event. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the action region requests to open or close. |
| `onOpen` | `() => void` | Fired when opening starts. |
| `onClose` | `() => void` | Fired when closing starts. |
| `onOpened` | `(element: HTMLElement) => void` | Fired with the action-region `HTMLElement` after its opening transition completes. |
| `onClosed` | `(element: HTMLElement) => void` | Fired with the action-region `HTMLElement` after its closing transition completes. |

### Fab Methods

`ref` (`FabInstance`) forwards to the root native `HTMLDivElement`.

## Types

```ts
import {
  Fab,
  type FabDrag,
  type FabInstance,
  type FabPlacement,
  type FabPosition,
  type FabProps,
  type FabTrigger,
  type FabTriggerProps,
} from '@maple-design/ui-react'
```

| Type | Description |
| --- | --- |
| `FabProps` | Public props interface for `Fab`. |
| `FabInstance` | Root native `HTMLDivElement` ref type. |
| `FabPosition` | Physical corner position union. |
| `FabPlacement` | Action-region expansion direction union. |
| `FabDrag` | Drag configuration union. |
| `FabTriggerProps` | ARIA attribute subset supplied to `renderTrigger`. |

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-fab-action-border-radius` | `50%` | `border-radius` |
| `--mp-fab-action-margin` | `6px` | `margin` |
| `--mp-fab-action-size` | `40px` | `height`, `min-width`, `width` |
| `--mp-fab-actions-padding` | `10px 0` | `padding` |
| `--mp-fab-bottom` | `16px` | `bottom` |
| `--mp-fab-left` | `16px` | `left` |
| `--mp-fab-right` | `16px` | `right` |
| `--mp-fab-top` | `70px` | `top` |
| `--mp-fab-transition-standard-easing` | `cubic-bezier(0.4, 0, 0.2, 1)` | `transition` |
| `--mp-fab-trigger-active-icon-size` | `22px` | `font-size` |
| `--mp-fab-trigger-border-radius` | `50%` | `border-radius` |
| `--mp-fab-trigger-inactive-icon-size` | `26px` | `font-size` |
| `--mp-fab-trigger-size` | `56px` | `height`, `min-width`, `width` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-fab-action-border-radius: 50%;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
