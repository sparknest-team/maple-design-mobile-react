## Trigger API

Import `Trigger` and types `TriggerProps`, `TriggerInstance`, `TriggerReferenceSlotProps`, `TriggerEvent`, `TriggerPlacement`, `TriggerStrategy`, `TriggerPopupTranslate`, `TriggerReference` from `@maple-design/ui-react/trigger`, and load its stylesheet from `@maple-design/ui-react/trigger/style`.

### Props

The reference element and popup can live in separate containers; positioning across same-origin `iframe` boundaries automatically accounts for frame borders, padding and scaling. When `duration` is omitted, transition completion callbacks wait for computed CSS transitions or animations after the destination class is applied.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | `undefined` | Controlled popup visibility. |
| `defaultOpen` | `boolean` | `false` | Initial visibility in uncontrolled mode. |
| `trigger` | `'hover' \| 'click' \| 'focus' \| 'contextMenu' \| 'manual' \| readonly TriggerEvent[]` | `'hover'` | Trigger mode or array of trigger modes. |
| `disabled` | `boolean` | `false` | Suppresses trigger interactions. |
| `reference` | `HTMLElement \| SVGElement \| string` | - | Existing HTML/SVG element or CSS selector used as the reference anchor. |
| `mouseEnterDelay` | `number` | `100` | Hover open delay in milliseconds. |
| `mouseLeaveDelay` | `number` | `100` | Hover close delay in milliseconds. |
| `focusDelay` | `number` | `0` | Focus open delay in milliseconds. |
| `popupHoverStay` | `boolean` | `true` | Keeps the popup open while hovering inside the popup panel. |
| `clickOutsideToClose` | `boolean` | `true` | Requests closing when clicking outside the reference and popup. |
| `closeOnClickReference` | `boolean` | `true` | Closes an open popup when clicking the reference element again. |
| `blurToClose` | `boolean` | `true` | Closes the popup when focus leaves the reference and popup scope. |
| `escToClose` | `boolean` | `true` | Requests closing the top popup when pressing Escape. |
| `restoreFocus` | `boolean` | `true` | Restores focus to the reference element after dismissing with Escape. |
| `preventFocus` | `boolean` | `false` | Prevents pointer presses inside the popup from moving focus. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mount target selector or element, or `false` for inline rendering. |
| `placement` | `TriggerPlacement` | `'bottom'` | One of the 12 placements relative to the reference element. |
| `strategy` | `'absolute' \| 'fixed'` | `'absolute'` | CSS positioning strategy. |
| `dir` | `'ltr' \| 'rtl'` | - | Overrides the inherited reading direction. |
| `popupOffset` | `number` | `0` | Main-axis pixel gap between the reference and popup. |
| `popupTranslate` | `readonly [number, number] \| Partial<Record<TriggerPlacement, readonly [number, number]>>` | - | Additional `[x, y]` translation tuple or per-placement translation map. |
| `cover` | `boolean` | `false` | Overlaps the popup directly over the reference element. |
| `alignPoint` | `boolean` | `false` | Anchors the popup at the pointer coordinates. |
| `showArrow` | `boolean` | `false` | Displays the directional arrow element. |
| `autoFitPosition` | `boolean` | `true` | Flips or shifts placement automatically to stay within the viewport. |
| `autoFixPosition` | `boolean` | `true` | Tracks reference size and position changes while open. |
| `autoFitPopupWidth` | `boolean` | `false` | Matches the popup width to the reference width. |
| `autoFitPopupMinWidth` | `boolean` | `false` | Sets popup `min-width` to the reference width. |
| `autoFitTransformOrigin` | `boolean` | `false` | Computes `transform-origin` automatically from the resolved placement. |
| `updateAtScroll` | `boolean` | `false` | Repositions the popup on ancestor scroll events. |
| `scrollToClose` | `boolean` | `false` | Closes the popup when scrolling exceeds `scrollToCloseDistance`. |
| `scrollToCloseDistance` | `number` | `0` | Scroll distance threshold in pixels before `scrollToClose` dismisses the popup. |
| `unmountOnClose` | `boolean` | `true` | Unmounts popup content when closed. |
| `hideEmpty` | `boolean` | `false` | Prevents opening when `content` is empty. |
| `animationName` | `string` | `'trigger-fade'` | CSS transition class prefix. |
| `duration` | `number \| { enter: number; leave: number }` | - | Explicit enter and leave transition durations in milliseconds. |
| `popupClass` | `PopupClassValue` | - | Class name applied to the outer popup wrapper. |
| `popupStyle` | `CSSProperties` | - | Inline style applied to the outer popup wrapper. |
| `contentClass` | `PopupClassValue` | - | Class name applied to the inner content element. |
| `contentStyle` | `CSSProperties` | - | Inline style applied to the inner content element. |
| `arrowClass` | `PopupClassValue` | - | Class name applied to the arrow element. |
| `arrowStyle` | `CSSProperties` | - | Inline style applied to the arrow element. |
| `openedClass` | `PopupClassValue` | - | Class name added to the reference element while open. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | Single child element used as the reference anchor. |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | Custom reference renderer using `scope.open` and `scope.bindReference()`. |
| `content` | `ReactNode` | Popup body content. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Reports requested visibility changes. |
| `onOpen` | `() => void` | Fired when the enter transition starts. |
| `onOpened` | `() => void` | Fired when the enter transition completes. |
| `onClose` | `() => void` | Fired when the exit transition starts. |
| `onClosed` | `() => void` | Fired when the exit transition completes. |
| `onClickOutside` | `(event: Event) => void` | Fired on pointer clicks outside the reference and popup. |
| `onResize` | `() => void` | Fired with no arguments after repositioning when `autoFixPosition` observes a reference size change while open. |

### Instance Methods

`ref` exposes `TriggerInstance`. Call `getReference()` or `focusReference()` in the same handler after `setReference()` to use the new anchor immediately.

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `() => void` | Opens the popup. |
| `close` | `() => void` | Closes the popup. |
| `resize` | `() => void` | Remeasures and repositions the open popup. |
| `focusReference` | `() => void` | Returns focus to the reference element. |
| `setReference` | `(target?: TriggerReference) => void` | Dynamically updates the external reference element. |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | Returns the currently resolved reference element. |
| `isTopLayer` | `(event?: Event) => boolean` | Checks whether this popup is the top layer or owns the given event. |
| `allowClose` | `() => void` | Releases focus hold so blur dismissal can proceed. |
