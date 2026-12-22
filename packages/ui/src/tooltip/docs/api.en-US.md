## API

Import `Tooltip`, `TooltipProps` and `TooltipInstance` from `@maple-design/ui-react/tooltip`, and load its stylesheet from `@maple-design/ui-react/tooltip/style`. `Tooltip` supports all interaction and positioning options from `Trigger`, and automatically links the reference element to visible tooltip content via `aria-describedby`.

### Tooltip Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `trigger` | Trigger interaction modes. | `TriggerEvent \| readonly TriggerEvent[]` | `['hover', 'focus']` |
| `placement` | Tooltip placement relative to the reference element. | `TriggerPlacement` | `'top'` |
| `showArrow` | Shows the directional arrow pointing to the reference. | `boolean` | `true` |
| `popupOffset` | Pixel gap between the reference element and tooltip. | `number` | `10` |
| `hideEmpty` | Suppresses rendering when `content` is empty. | `boolean` | `true` |
| `size` | Tooltip padding and font size scale. | `'xs' \| 'md'` | `'md'` |
| `status` | Semantic status palette. | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `color` | Custom background color for the tooltip body and arrow. | `string` | - |
| `textColor` | Custom text color override. | `string` | - |
| `open` | Controlled visibility. | `boolean` | `undefined` |
| `defaultOpen` | Initial visibility in uncontrolled mode. | `boolean` | `false` |
| `unmountOnClose` | Unmounts tooltip DOM after closing. | `boolean` | `true` |
| `disabled` | Disables opening the tooltip. | `boolean` | `false` |
| `reference` | External reference element or CSS selector. | `HTMLElement \| SVGElement \| string` | `undefined` |
| `popupContainer` | Portal mount container; pass `false` to render inline. | `string \| HTMLElement \| false` | - |

### Tooltip Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | Single child element used as the reference trigger. |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | Custom reference renderer; apply `scope.bindReference()` attributes to the trigger element. |
| `content` | `ReactNode` | Tooltip message content. |

### Tooltip Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fired when the tooltip requests to open or close. |
| `onOpen` | `() => void` | Fired when the enter transition starts. |
| `onOpened` | `() => void` | Fired when the enter transition completes. |
| `onClose` | `() => void` | Fired when the exit transition starts. |
| `onClosed` | `() => void` | Fired when the exit transition completes. |
| `onClickOutside` | `(event: Event) => void` | Fired when clicking outside the reference and tooltip. |
| `onResize` | `() => void` | Fired after repositioning when the reference resizes. |

### useTooltip Options

| Method | Signature | Description |
| --- | --- | --- |
| `useTooltip` | `(options?: string \| TooltipHookOptions) => { referenceProps: HTMLAttributes<HTMLElement>; tooltip: ReactNode }` | Pass a text string, a content and placement object, or `{ ellipsis: true }` for overflow text hints; apply `referenceProps` to the element and render the returned `tooltip` in the same React tree. |

### Tooltip Methods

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

## Types

```ts
import {
  Tooltip,
  type TooltipInstance,
  type TooltipProps,
  type TooltipSize,
  type TooltipStatus,
} from '@maple-design/ui-react'
```

```ts
export type TooltipSize = "xs" | "md"
export type TooltipStatus = "default" | "primary" | "info" | "success" | "warning" | "danger"
```

## CSS Variables

All built-in themes use opacity 1. Colored solid text follows Button on-dark in both light/dark modes. Maple dark mode retains 4px radius, 14px font and 8px/16px vertical/horizontal padding. Neutral surfaces remain dark in both modes. `color` sets content/arrow backgrounds; `text-color` sets text. Explicit content-style/arrow-style override their respective nodes. Recheck custom colors/opacity.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-tooltip-animation-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-tooltip-backdrop-filter` | `var(--mp-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--mp-tooltip-background-color` | `var(--mp-sys-color-surface-tooltip)` | `background-color` |
| `--mp-tooltip-border-color` | `transparent` | `border` |
| `--mp-tooltip-border-radius` | `var(--mp-sys-radius-sm)` | `border-radius` |
| `--mp-tooltip-border-width` | `var(--mp-sys-popup-border-width)` | `border` |
| `--mp-tooltip-box-shadow` | `var(--mp-sys-shadow-sm)` | `box-shadow` |
| `--mp-tooltip-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-tooltip-line-height` | `var(--mp-line-height)` | `line-height` |
| `--mp-tooltip-max-width` | `350px` | `max-width` |
| `--mp-tooltip-opacity` | `1` | `opacity` |
| `--mp-tooltip-padding-horizontal` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-tooltip-padding-vertical` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-tooltip-size-xs-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-tooltip-size-xs-padding-horizontal` | `var(--mp-sys-space-4)` | `padding` |
| `--mp-tooltip-size-xs-padding-vertical` | `var(--mp-sys-space-2)` | `padding` |
| `--mp-tooltip-status-danger-background-color` | `var(--mp-sys-color-status-danger)` | `background-color` |
| `--mp-tooltip-status-danger-text-color` | `var(--mp-sys-color-content-on-danger)` | `color` |
| `--mp-tooltip-status-info-background-color` | `var(--mp-sys-color-status-info)` | `background-color` |
| `--mp-tooltip-status-info-text-color` | `var(--mp-sys-color-content-on-info)` | `color` |
| `--mp-tooltip-status-primary-background-color` | `var(--mp-sys-color-action-primary)` | `background-color` |
| `--mp-tooltip-status-primary-text-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-tooltip-status-success-background-color` | `var(--mp-sys-color-status-success)` | `background-color` |
| `--mp-tooltip-status-success-text-color` | `var(--mp-sys-color-content-on-success)` | `color` |
| `--mp-tooltip-status-warning-background-color` | `var(--mp-sys-color-status-warning)` | `background-color` |
| `--mp-tooltip-status-warning-text-color` | `var(--mp-sys-color-content-on-warning)` | `color` |
| `--mp-tooltip-text-color` | `var(--mp-sys-color-content-on-dark)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-tooltip-background-color: var(--mp-sys-color-surface-tooltip);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
