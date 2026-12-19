## Tooltip API

Import `Tooltip`, `TooltipProps` and `TooltipInstance` from `@maple-design/ui-react/tooltip`, and load its stylesheet from `@maple-design/ui-react/tooltip/style`. `Tooltip` supports all interaction and positioning options from `Trigger`, and automatically links the reference element to visible tooltip content via `aria-describedby`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `TriggerEvent \| readonly TriggerEvent[]` | `['hover', 'focus']` | Trigger interaction modes. |
| `placement` | `TriggerPlacement` | `'top'` | Tooltip placement relative to the reference element. |
| `showArrow` | `boolean` | `true` | Shows the directional arrow pointing to the reference. |
| `popupOffset` | `number` | `10` | Pixel gap between the reference element and tooltip. |
| `hideEmpty` | `boolean` | `true` | Suppresses rendering when `content` is empty. |
| `size` | `'xs' \| 'md'` | `'md'` | Tooltip padding and font size scale. |
| `status` | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` | Semantic status palette. |
| `color` | `string` | - | Custom background color for the tooltip body and arrow. |
| `textColor` | `string` | - | Custom text color override. |
| `open` | `boolean` | `undefined` | Controlled visibility. |
| `defaultOpen` | `boolean` | `false` | Initial visibility in uncontrolled mode. |
| `unmountOnClose` | `boolean` | `true` | Unmounts tooltip DOM after closing. |
| `disabled` | `boolean` | `false` | Disables opening the tooltip. |
| `reference` | `HTMLElement \| SVGElement \| string` | `undefined` | External reference element or CSS selector. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Portal mount container; pass `false` to render inline. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | Single child element used as the reference trigger. |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | Custom reference renderer; apply `scope.bindReference()` attributes to the trigger element. |
| `content` | `ReactNode` | Tooltip message content. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fired when the tooltip requests to open or close. |
| `onOpen` | `() => void` | Fired when the enter transition starts. |
| `onOpened` | `() => void` | Fired when the enter transition completes. |
| `onClose` | `() => void` | Fired when the exit transition starts. |
| `onClosed` | `() => void` | Fired when the exit transition completes. |
| `onClickOutside` | `(event: Event) => void` | Fired when clicking outside the reference and tooltip. |
| `onResize` | `() => void` | Fired after repositioning when the reference resizes. |

### Hook API

| Method | Signature | Description |
| --- | --- | --- |
| `useTooltip` | `(options?: string \| TooltipHookOptions) => { referenceProps: HTMLAttributes<HTMLElement>; tooltip: ReactNode }` | Pass a text string, a content and placement object, or `{ ellipsis: true }` for overflow text hints; apply `referenceProps` to the element and render the returned `tooltip` in the same React tree. |

### Instance Methods

On `Tooltip`, `ref` exposes `TooltipInstance`. After calling `setReference()`, you can call `getReference()` or `focusReference()` in the same handler to inspect and focus the new anchor.

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `() => void` | Opens the tooltip popup. |
| `close` | `() => void` | Closes the tooltip popup. |
| `resize` | `() => void` | Remeasures and repositions the open tooltip. |
| `focusReference` | `() => void` | Returns focus to the reference element. |
| `setReference` | `(target?: TriggerReference) => void` | Dynamically updates the external reference element. |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | Returns the currently resolved reference element. |
| `isTopLayer` | `(event?: Event) => boolean` | Checks whether this tooltip is the top layer or owns the given event. |
