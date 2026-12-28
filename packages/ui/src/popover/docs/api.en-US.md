## API

Import `Popover`, `PopoverProps` and `PopoverInstance` from `@maple-design/ui-react/popover`, and load its stylesheet from `@maple-design/ui-react/popover/style`. `Popover` supports all interaction, positioning, class/style and lifecycle options from `Trigger`.

### Popover Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `trigger` | Trigger interaction mode (`'click'`, `'hover'`, `'focus'`, `'context-menu'` or an array). | `PopoverTrigger \| readonly PopoverTrigger[]` | `'click'` |
| `placement` | Popup placement relative to the reference element. | `PopoverPlacement` | `'bottom'` |
| `showArrow` | Displays the directional arrow pointing to the reference. | `boolean` | `true` |
| `popupOffset` | Pixel gap between the reference element and the popover. | `number` | `10` |
| `open` | Controlled popup visibility. | `boolean` | `undefined` |
| `defaultOpen` | Initial visibility in uncontrolled mode. | `boolean` | `false` |
| `unmountOnClose` | Unmounts content on close; defaults to `false` so draft inputs and React state stay mounted. | `boolean` | `false` |
| `closeOnClickReference` | Closes an open popover when clicking the reference element again. | `boolean` | `true` |
| `clickOutsideToClose` | Requests closing when clicking outside the popover and reference. | `boolean` | `true` |
| `escToClose` | Requests closing when pressing Escape. | `boolean` | `true` |
| `disabled` | Disables opening the popover. | `boolean` | `false` |
| `reference` | Attaches the popover to an external reference element or selector. | `HTMLElement \| SVGElement \| string` | `undefined` |
| `popupContainer` | Portal mount container; changing it moves a live open popup to the new container. | `string \| HTMLElement \| false` | - |
| `strategy` | CSS positioning strategy. | `'absolute' \| 'fixed'` | `'absolute'` |
| `autoFitPosition` | Flips or shifts placement automatically when viewport space is constrained. | `boolean` | `true` |
| `autoFitTransformOrigin` | Computes `transform-origin` automatically from the resolved placement. | `boolean` | `true` |

### Popover Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | Single child element used as the reference trigger. |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | Custom reference renderer; apply `scope.bindReference()` attributes to the rendered trigger element. |
| `title` | `ReactNode` | Popover heading; also names the popup dialog region when supplied. |
| `content` | `ReactNode` | Main body content of the popover. |

### Popover Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fired when the popover requests to open or close. |
| `onOpen` | `() => void` | Fired when the enter transition starts. |
| `onOpened` | `() => void` | Fired when the enter transition completes. |
| `onClose` | `() => void` | Fired when the exit transition starts. |
| `onClosed` | `() => void` | Fired when the exit transition completes. |
| `onClickOutside` | `(event: Event) => void` | Fired when a pointer click occurs outside the reference and popup. |
| `onResize` | `() => void` | Fired when the reference or popup resizes and repositions. |

### Popover Methods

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

## Types

```ts
import {
  Popover,
  type PopoverInstance,
  type PopoverPlacement,
  type PopoverProps,
  type PopoverTrigger,
} from '@maple-design/ui-react'
```

```ts
export type PopoverTrigger = TriggerEvent
export type PopoverPlacement = TriggerPlacement
```

## CSS Variables

Maple dark mode retains a 2px radius and platform-specific shadows. Content and arrows share background/border variables, independent of Trigger style-loading order.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-popover-animation-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-popover-arrow-z-index` | `1` | `z-index` |
| `--mp-popover-backdrop-filter` | `var(--mp-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--mp-popover-background-color` | `var(--mp-sys-color-surface-overlay)` | `background-color` |
| `--mp-popover-border-color` | `var(--mp-sys-popup-border-color)` | `border` |
| `--mp-popover-border-radius` | `var(--mp-sys-popup-border-radius)` | `border-radius` |
| `--mp-popover-border-width` | `var(--mp-sys-popup-border-width)` | `border` |
| `--mp-popover-box-shadow` | `var(--mp-sys-popup-shadow)` | `box-shadow` |
| `--mp-popover-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-popover-line-height` | `var(--mp-line-height)` | `line-height` |
| `--mp-popover-padding-horizontal` | `var(--mp-sys-space-7)` | `padding` |
| `--mp-popover-padding-vertical` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-popover-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-popover-title-content-gap` | `var(--mp-sys-space-2)` | `margin-top` |
| `--mp-popover-title-font-size` | `var(--mp-sys-font-size-lg)` | `font-size` |
| `--mp-popover-title-font-weight` | `var(--mp-sys-font-weight-medium)` | `font-weight` |
| `--mp-popover-title-text-color` | `var(--mp-sys-color-content-primary)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-popover-background-color: var(--mp-sys-color-surface-overlay);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
