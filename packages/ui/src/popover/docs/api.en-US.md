## Popover API

Import `Popover`, `PopoverProps` and `PopoverInstance` from `@maple-design/ui-react/popover`, and load its stylesheet from `@maple-design/ui-react/popover/style`. `Popover` supports all interaction, positioning, class/style and lifecycle options from `Trigger`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `PopoverTrigger \| readonly PopoverTrigger[]` | `'click'` | Trigger interaction mode (`'click'`, `'hover'`, `'focus'`, `'context-menu'` or an array). |
| `placement` | `PopoverPlacement` | `'bottom'` | Popup placement relative to the reference element. |
| `showArrow` | `boolean` | `true` | Displays the directional arrow pointing to the reference. |
| `popupOffset` | `number` | `10` | Pixel gap between the reference element and the popover. |
| `open` | `boolean` | `undefined` | Controlled popup visibility. |
| `defaultOpen` | `boolean` | `false` | Initial visibility in uncontrolled mode. |
| `unmountOnClose` | `boolean` | `false` | Unmounts content on close; defaults to `false` so draft inputs and React state stay mounted. |
| `closeOnClickReference` | `boolean` | `true` | Closes an open popover when clicking the reference element again. |
| `clickOutsideToClose` | `boolean` | `true` | Requests closing when clicking outside the popover and reference. |
| `escToClose` | `boolean` | `true` | Requests closing when pressing Escape. |
| `disabled` | `boolean` | `false` | Disables opening the popover. |
| `reference` | `HTMLElement \| SVGElement \| string` | `undefined` | Attaches the popover to an external reference element or selector. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Portal mount container; changing it moves a live open popup to the new container. |
| `strategy` | `'absolute' \| 'fixed'` | `'absolute'` | CSS positioning strategy. |
| `autoFitPosition` | `boolean` | `true` | Flips or shifts placement automatically when viewport space is constrained. |
| `autoFitTransformOrigin` | `boolean` | `true` | Computes `transform-origin` automatically from the resolved placement. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | Single child element used as the reference trigger. |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | Custom reference renderer; apply `scope.bindReference()` attributes to the rendered trigger element. |
| `title` | `ReactNode` | Popover heading; also names the popup dialog region when supplied. |
| `content` | `ReactNode` | Main body content of the popover. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fired when the popover requests to open or close. |
| `onOpen` | `() => void` | Fired when the enter transition starts. |
| `onOpened` | `() => void` | Fired when the enter transition completes. |
| `onClose` | `() => void` | Fired when the exit transition starts. |
| `onClosed` | `() => void` | Fired when the exit transition completes. |
| `onClickOutside` | `(event: Event) => void` | Fired when a pointer click occurs outside the reference and popup. |
| `onResize` | `() => void` | Fired when the reference or popup resizes and repositions. |

### Instance Methods

`ref` exposes `PopoverInstance`. After calling `setReference()`, you can call `getReference()` or `focusReference()` in the same event handler to read and focus the new anchor immediately.

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `() => void` | Opens the popover. |
| `close` | `() => void` | Closes the popover. |
| `resize` | `() => void` | Remeasures and repositions the open popover. |
| `focusReference` | `() => void` | Moves focus back to the reference element. |
| `setReference` | `(target?: TriggerReference) => void` | Dynamically updates the external reference element. |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | Returns the currently resolved reference element. |
| `isTopLayer` | `(event?: Event) => boolean` | Checks whether this popover is the top layer or owns the given event. |
| `allowClose` | `() => void` | Releases focus hold so blur dismissal can proceed. |
