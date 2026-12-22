## API

Import `Trigger` and types `TriggerProps`, `TriggerInstance`, `TriggerReferenceSlotProps`, `TriggerEvent`, `TriggerPlacement`, `TriggerStrategy`, `TriggerPopupTranslate`, `TriggerReference` from `@maple-design/ui-react/trigger`, and load its stylesheet from `@maple-design/ui-react/trigger/style`.

### Trigger Props

The reference element and popup can live in separate containers; positioning across same-origin `iframe` boundaries automatically accounts for frame borders, padding and scaling. When `duration` is omitted, transition completion callbacks wait for computed CSS transitions or animations after the destination class is applied.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `open` | Controlled popup visibility. | `boolean` | `undefined` |
| `defaultOpen` | Initial visibility in uncontrolled mode. | `boolean` | `false` |
| `trigger` | Trigger mode or array of trigger modes. | `'hover' \| 'click' \| 'focus' \| 'contextMenu' \| 'manual' \| readonly TriggerEvent[]` | `'hover'` |
| `disabled` | Suppresses trigger interactions. | `boolean` | `false` |
| `reference` | Existing HTML/SVG element or CSS selector used as the reference anchor. | `HTMLElement \| SVGElement \| string` | - |
| `mouseEnterDelay` | Hover open delay in milliseconds. | `number` | `100` |
| `mouseLeaveDelay` | Hover close delay in milliseconds. | `number` | `100` |
| `focusDelay` | Focus open delay in milliseconds. | `number` | `0` |
| `popupHoverStay` | Keeps the popup open while hovering inside the popup panel. | `boolean` | `true` |
| `clickOutsideToClose` | Requests closing when clicking outside the reference and popup. | `boolean` | `true` |
| `closeOnClickReference` | Closes an open popup when clicking the reference element again. | `boolean` | `true` |
| `blurToClose` | Closes the popup when focus leaves the reference and popup scope. | `boolean` | `true` |
| `escToClose` | Requests closing the top popup when pressing Escape. | `boolean` | `true` |
| `restoreFocus` | Restores focus to the reference element after dismissing with Escape. | `boolean` | `true` |
| `preventFocus` | Prevents pointer presses inside the popup from moving focus. | `boolean` | `false` |
| `popupContainer` | Mount target selector or element, or `false` for inline rendering. | `string \| HTMLElement \| false` | - |
| `placement` | One of the 12 placements relative to the reference element. | `TriggerPlacement` | `'bottom'` |
| `strategy` | CSS positioning strategy. | `'absolute' \| 'fixed'` | `'absolute'` |
| `dir` | Overrides the inherited reading direction. | `'ltr' \| 'rtl'` | - |
| `popupOffset` | Main-axis pixel gap between the reference and popup. | `number` | `0` |
| `popupTranslate` | Additional `[x, y]` translation tuple or per-placement translation map. | `readonly [number, number] \| Partial<Record<TriggerPlacement, readonly [number, number]>>` | - |
| `cover` | Overlaps the popup directly over the reference element. | `boolean` | `false` |
| `alignPoint` | Anchors the popup at the pointer coordinates. | `boolean` | `false` |
| `showArrow` | Displays the directional arrow element. | `boolean` | `false` |
| `autoFitPosition` | Flips or shifts placement automatically to stay within the viewport. | `boolean` | `true` |
| `autoFixPosition` | Tracks reference size and position changes while open. | `boolean` | `true` |
| `autoFitPopupWidth` | Matches the popup width to the reference width. | `boolean` | `false` |
| `autoFitPopupMinWidth` | Sets popup `min-width` to the reference width. | `boolean` | `false` |
| `autoFitTransformOrigin` | Computes `transform-origin` automatically from the resolved placement. | `boolean` | `false` |
| `updateAtScroll` | Repositions the popup on ancestor scroll events. | `boolean` | `false` |
| `scrollToClose` | Closes the popup when scrolling exceeds `scrollToCloseDistance`. | `boolean` | `false` |
| `scrollToCloseDistance` | Scroll distance threshold in pixels before `scrollToClose` dismisses the popup. | `number` | `0` |
| `unmountOnClose` | Unmounts popup content when closed. | `boolean` | `true` |
| `hideEmpty` | Prevents opening when `content` is empty. | `boolean` | `false` |
| `animationName` | CSS transition class prefix. | `string` | `'trigger-fade'` |
| `duration` | Explicit enter and leave transition durations in milliseconds. | `number \| { enter: number; leave: number }` | - |
| `popupClass` | Class name applied to the outer popup wrapper. | `PopupClassValue` | - |
| `popupStyle` | Inline style applied to the outer popup wrapper. | `CSSProperties` | - |
| `contentClass` | Class name applied to the inner content element. | `PopupClassValue` | - |
| `contentStyle` | Inline style applied to the inner content element. | `CSSProperties` | - |
| `arrowClass` | Class name applied to the arrow element. | `PopupClassValue` | - |
| `arrowStyle` | Inline style applied to the arrow element. | `CSSProperties` | - |
| `openedClass` | Class name added to the reference element while open. | `PopupClassValue` | - |

### Trigger Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | Single child element used as the reference anchor. |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | Custom reference renderer using `scope.open` and `scope.bindReference()`. |
| `content` | `ReactNode` | Popup body content. |

### Trigger Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Reports requested visibility changes. |
| `onOpen` | `() => void` | Fired when the enter transition starts. |
| `onOpened` | `() => void` | Fired when the enter transition completes. |
| `onClose` | `() => void` | Fired when the exit transition starts. |
| `onClosed` | `() => void` | Fired when the exit transition completes. |
| `onClickOutside` | `(event: Event) => void` | Fired on pointer clicks outside the reference and popup. |
| `onResize` | `() => void` | Fired with no arguments after repositioning when `autoFixPosition` observes a reference size change while open. |

### Trigger Methods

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

## Types

```ts
import {
  Trigger,
  type TriggerEvent,
  type TriggerInstance,
  type TriggerPlacement,
  type TriggerPopupTranslate,
  type TriggerProps,
  type TriggerReference,
  type TriggerReferenceAttrs,
  type TriggerReferenceSlotProps,
  type TriggerSlots,
  type TriggerStrategy,
} from '@maple-design/ui-react'
```

```ts
export type TriggerReference = HTMLElement | SVGElement | string
```

## Reference element events and attribute binding

`Trigger` attaches interaction handlers, `openedClass`, and semantic ARIA attributes directly to the resolved reference element rather than the popup surface: a single React element passed as `children` is cloned with merged `ref`, classes, ARIA attributes, and `onClick`, `onMouseEnter`, `onMouseLeave`, `onFocus`, `onBlur`, and `onContextMenu` handlers while preserving authored callbacks; `renderReference` callers spread `scope.bindReference(props)` onto their anchor element; and an external `reference` (element or selector) receives native `click`, `mouseenter`, `mouseleave`, `focusin`, `focusout`, and `contextmenu` listeners that unbind automatically when the target changes or unmounts. Authored event handlers remain notification-only—returned Promises do not drive popup opening or loading state.

When multiple `Trigger`-based overlays (such as `Tooltip` or `Popover`) share an external reference element, `aria-describedby` token IDs are merged without duplicates. Unmounting one trigger removes only the IDs contributed exclusively by that trigger, and unmounting the last trigger restores the latest attribute value written by the application.

`strategy="fixed"` accounts for `fixed` containing blocks created by ancestor `transform`, `filter`, `perspective`, or `contain` properties as well as axis-aligned scaling (rotated or skewed coordinate systems are not guaranteed). For accessible same-origin `iframe` references, coordinate conversion and document-level listeners bridge the reference and popup documents; cross-origin or unrelated browsing contexts are not supported. With `updateAtScroll` enabled, scrolling either document or any scrollable ancestor repositions the popup.

When a popup mounts inside a closed `ShadowRoot` (`mode: 'closed'`) in the same document, `Trigger` distinguishes clicks inside the popup from outside clicks. Clicks passing through the closed shadow host are classified in a deferred task; account for this if application logic depends on exact dismissal timing.

When a reference element is slotted into a scroll container inside a closed `ShadowRoot`, an outer `Trigger` cannot access the closed slot or scroll container to attach scroll listeners automatically. The closed component can call `triggerRef.current?.resize()` on internal scroll or slot changes, and for scroll-to-close behavior can call `triggerRef.current?.close()` once an application threshold is crossed, cleaning up its listeners on unmount.

A popup mounted inside an `iframe` remains clipped by that `iframe`'s viewport; even when cross-document coordinate conversion is exact, content extending outside the `iframe` bounds is not visible.

## CSS Variables

Tooltip/Popover define arrow appearance themselves. Override their component variables rather than Trigger arrow-background.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-trigger-arrow-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-trigger-arrow-border-radius` | `var(--mp-sys-radius-sm)` | `border-radius` |
| `--mp-trigger-arrow-size` | `var(--mp-sys-space-4)` | `height`, `width` |
| `--mp-trigger-transition-duration` | `var(--mp-sys-motion-duration-fast)` | `transition` |
| `--mp-trigger-transition-easing` | `var(--mp-sys-motion-easing-standard)` | `transition` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-trigger-arrow-background-color: var(--mp-sys-color-surface-overlay);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
