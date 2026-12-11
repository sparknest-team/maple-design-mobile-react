## API

Import the named `Fab` component and its types from `@maple-design/ui-react/fab`. Load `@maple-design/ui-react/fab/style` for on-demand styles.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | - | Controlled visibility of the expanded action region. |
| `defaultOpen` | `boolean` | `false` | Initial action region visibility in uncontrolled mode. |
| `visible` | `boolean` | `true` | Shows or hides the entire FAB control while preserving mounted children. |
| `position` | `"top-left" \| "top-right" \| "bottom-left" \| "bottom-right"` | `"bottom-right"` | Physical corner where the trigger docks. |
| `placement` | `"top" \| "right" \| "bottom" \| "left"` | `"top"` | Physical direction in which the action list expands. |
| `fixed` | `boolean` | `true` | Uses `fixed` positioning (`false` switches to absolute positioning and disables dragging). |
| `drag` | `boolean \| Pick<DragProps, "axis" \| "attraction" \| "boundary">` | `false` | Enables touch dragging or supplies `axis`, `attraction`, and `boundary` options (only active when `fixed` is `true`). |
| `top` | `number \| string` | - | Explicit top offset override (numbers are treated as pixels). |
| `right` | `number \| string` | - | Explicit right offset override (numbers are treated as pixels). |
| `bottom` | `number \| string` | - | Explicit bottom offset override (numbers are treated as pixels). |
| `left` | `number \| string` | - | Explicit left offset override (numbers are treated as pixels). |
| `zIndex` | `number \| string` | `90` | Stack level (`z-index`). |
| `popupContainer` | `string \| HTMLElement \| false` | `"body"` | Portal mount target. |
| `safeArea` | `boolean` | `false` | Applies device safe-area insets at the chosen corner. |
| `trigger` | `"click" \| "hover"` | `"click"` | Interaction mode that toggles the action region. |
| `disabled` | `boolean` | `false` | Disables trigger activation. |
| `status` | `SemanticStatus` | `"primary"` | Semantic color status of the trigger button. |
| `color` | `string` | - | Custom background color of the trigger button. |
| `elevation` | `boolean \| number` | `true` | Shadow elevation of the trigger button. |
| `closedIcon` | `string` | `"plus"` | Registered icon name shown while closed. |
| `openIcon` | `string` | `"close"` | Registered icon name shown while open. |
| `closedIconSize` | `number \| string` | - | Icon size while closed. |
| `openIconSize` | `number \| string` | - | Icon size while open. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Action items rendered inside the expandable action region. |
| `renderTrigger` | `(scope: { open: boolean; triggerProps: FabTriggerProps }) => ReactNode` | Custom trigger renderer; spread `scope.triggerProps` onto the rendered trigger button. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(open: boolean, event: MouseEvent<HTMLDivElement>) => void` | Fired on trigger click with the requested `open` state and click event. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the action region requests to open or close. |
| `onOpen` | `() => void` | Fired when opening starts. |
| `onClose` | `() => void` | Fired when closing starts. |
| `onOpened` | `(element: HTMLElement) => void` | Fired with the action-region `HTMLElement` after its opening transition completes. |
| `onClosed` | `(element: HTMLElement) => void` | Fired with the action-region `HTMLElement` after its closing transition completes. |

### Ref

`ref` (`FabInstance`) forwards to the root native `HTMLDivElement`.

### Types

| Type | Description |
| --- | --- |
| `FabProps` | Public props interface for `Fab`. |
| `FabInstance` | Root native `HTMLDivElement` ref type. |
| `FabPosition` | Physical corner position union. |
| `FabPlacement` | Action-region expansion direction union. |
| `FabDrag` | Drag configuration union. |
| `FabTriggerProps` | ARIA attribute subset supplied to `renderTrigger`. |

### CSS Variables

| Variable | Description |
| --- | --- |
| `--mp-fab-top` | Default top physical inset. |
| `--mp-fab-bottom` | Default bottom physical inset. |
| `--mp-fab-left` | Default left physical inset. |
| `--mp-fab-right` | Default right physical inset. |
| `--mp-fab-trigger-size` | Primary trigger button size. |
| `--mp-fab-trigger-border-radius` | Primary trigger corner radius. |
| `--mp-fab-trigger-inactive-icon-size` | Closed-state trigger icon size. |
| `--mp-fab-trigger-active-icon-size` | Open-state trigger icon size. |
| `--mp-fab-actions-padding` | Action region padding. |
| `--mp-fab-action-margin` | Margin around individual action items. |
| `--mp-fab-action-size` | Individual action item size. |
| `--mp-fab-action-border-radius` | Individual action item corner radius. |
| `--mp-fab-transition-standard-easing` | Transition easing curve. |
