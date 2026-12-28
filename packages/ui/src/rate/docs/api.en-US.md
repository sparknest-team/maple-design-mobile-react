## API

Import `Rate`, `RateProps` and `RateInstance` from `@maple-design/ui-react/rate`. The stylesheet is `@maple-design/ui-react/rate/style`. Name the rating control with `ariaLabel` or native `aria-label`.

### Rate Props

During consecutive interactions, uncontrolled mode builds on the latest local score while controlled mode uses the score accepted by the owner. In deferred popup editing (`editMode="popup"`), confirming publishes the draft score, and cancelling discards queued click and keyboard events.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled rating score. | `number \| null` | `undefined` |
| `defaultValue` | Initial score in uncontrolled mode. | `number` | `0` |
| `count` | Total number of rating items. | `number \| string` | `5` |
| `allowHalf` | Enables `0.5` half-step selection. | `boolean` | `false` |
| `grading` | Enables the five-level expression grading mode. | `boolean` | `false` |
| `clearable` | Allows clearing by re-selecting the current score (or clearing inside the popup editor). | `boolean` | `false` |
| `emptyValue` | Value or factory published when cleared. | `number \| null \| (() => number \| null)` | `undefined` |
| `emptyValues` | Custom values treated as empty. | `readonly unknown[]` | - |
| `disabled` | Disables rating interaction. | `boolean` | `undefined` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | Displays the score as read-only without allowing edits. | `boolean` | `undefined` |
| `ariaLabel` | Accessible label for the rating control. | `string` | - |
| `color` | Active icon color or threshold-to-color map. | `string \| Record<string, string>` | - |
| `emptyColor` | Color applied to inactive empty icons. | `string` | - |
| `disabledColor` | Active icon color when disabled. | `string` | - |
| `size` | Size of each rating icon. | `number \| string` | - |
| `gap` | Spacing between adjacent rating items. | `number \| string` | - |
| `ripple` | Enables press ripple feedback on rating items. | `boolean` | `true` |
| `editMode` | Direct inline or deferred popup draft editing. | `'direct' \| 'popup'` | `'direct'` |
| `open` | Controlled visibility of the deferred popup editor. | `boolean` | `undefined` |
| `defaultOpen` | Initial visibility of the deferred popup editor. | `boolean` | `false` |
| `popupContainer` | Mount target for the deferred popup editor. | `string \| HTMLElement \| false` | - |
| `beforeCommit` | Async guard executed before confirming a deferred edit; return a boolean or Promise, or call `done`, and observe `context.signal` for cancellation. | `FormBeforeFieldCommit` | - |
| `readPretty` | Enables read-pretty presentation. | `boolean` | `undefined` |
| `emptyText` | Empty placeholder text in read-pretty mode. | `string` | - |

### Rate Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `icon` | `string \| ComponentType` | Registered icon name or component for filled items. |
| `halfIcon` | `string \| ComponentType` | Registered icon name or component for half-filled items. |
| `emptyIcon` | `string \| ComponentType` | Registered icon name or component for empty items. |
| `character` | `(state: { index: number; value: number; active: boolean }) => ReactNode` | Customizes each rating character from its index, current score and active state. |
| `renderRead` | `(value: number \| null, text: string) => ReactNode` | Customizes the `readPretty` presentation. |

### Rate Events

When the score changes, `onValueChange` runs before `onChange`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: number \| null) => void` | First callback fired when the rating value updates. |
| `onChange` | `(value: number \| null) => void` | Fired after `onValueChange` when the rating value commits. |
| `onHoverChange` | `(value: number \| null) => void` | Reports the pointer preview score during hover (or `0` when leaving). |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests a visibility change. |

### Rate Methods

`ref` exposes `RateInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the rating control or active deferred popup editor. |
| `blur` | `() => void` | Blurs the rating control or active deferred popup editor. |

## Types

```ts
import {
  Rate,
  type RateCharacterSlotProps,
  type RateColor,
  type RateEmits,
  type RateExpose,
  type RateIcon,
  type RateInstance,
  type RateProps,
  type RateReadSlotProps,
  type RateSlots,
} from '@maple-design/ui-react'
```

```ts
export type RateColor = string | Record<string, string>
export type RateIcon = string | ComponentType
export type RateInstance = RateExpose
```

## CSS Variables

Cedar defaults to gold stars and compact spacing. Maple defaults to the theme primary color and larger touch spacing. CSS variables with the same suffix serve the same purpose on both platforms, while defaults may differ.

`transition-duration` controls hover/color transitions, `scale-duration` controls selection animation, and `transition-timing-function` controls easing. Reduced motion disables these animations. `size` and `gap` props override the corresponding tokens for a single instance.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-rate-action-padding` | `4px` | `padding` |
| `--mp-rate-color-active` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-rate-active-scale` | `1.2` | `transform` |
| `--mp-rate-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-rate-empty-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-rate-error-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-rate-color-focus` | `var(--mp-sys-color-action-primary)` | Component styling |
| `--mp-rate-focus-offset` | `2px` | Component styling |
| `--mp-rate-focus-width` | `2px` | Component styling |
| `--mp-rate-gap` | `0px` | `margin-inline-end` |
| `--mp-rate-min-height` | `0px` | `min-height` |
| `--mp-rate-scale-duration` | `250ms` | `animation` |
| `--mp-rate-size` | `24px` | `font-size` |
| `--mp-rate-status-danger-color` | `var(--mp-sys-color-status-danger)` | `color` |
| `--mp-rate-status-default-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-rate-status-info-color` | `var(--mp-sys-color-status-info)` | `color` |
| `--mp-rate-status-primary-color` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-rate-status-secondary-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-rate-status-success-color` | `var(--mp-sys-color-status-success)` | `color` |
| `--mp-rate-status-tertiary-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-rate-status-warning-color` | `var(--mp-sys-color-status-warning)` | `color` |
| `--mp-rate-transition-duration` | `250ms` | `transition` |
| `--mp-rate-transition-timing-function` | `ease` | `animation`, `transition` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-rate-action-padding: 4px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
