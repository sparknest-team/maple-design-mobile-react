## API

Import `Switch`, `SwitchProps`, `SwitchValue`, `SwitchInstance` and `SwitchBeforeChange` from `@maple-design/ui-react/switch`. The component stylesheet is `@maple-design/ui-react/switch/style`.

### Switch Props

Calling `event.preventDefault()` inside `onClick` cancels the state change for pointer, Enter and Space activation, and a cancelled activation does not invoke `beforeChange`. While an IME is composing text, Enter and Space are left to the input method. Content rendered through a `Portal` outside the switch button DOM owns independent click, keyboard and focus events without toggling the switch. Name an icon-only switch with an associated `<label>` or `aria-label`. In deferred popup editing (`editMode="popup"`), consecutive interactions in an open editor each operate on the latest draft, and cancelling discards queued click and keyboard events.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled switch state value (`string \| number \| boolean`). | `SwitchValue \| null` | `undefined` |
| `defaultValue` | Initial state value in uncontrolled mode (defaults to `uncheckedValue`). | `SwitchValue` | `undefined` |
| `checkedValue` | Value representing the checked state. | `SwitchValue` | `true` |
| `uncheckedValue` | Value representing the unchecked state. | `SwitchValue` | `false` |
| `shape` | Track and handle corner shape. | `'default' \| 'rounded' \| 'pill'` | `'default'` |
| `variant` | Track and handle visual variant. | `'default' \| 'outline' \| 'tonal' \| 'line'` | `'default'` |
| `size` | Switch size scale. | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `status` | Semantic status color when checked; preserves default look when omitted. | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `ripple` | Enables press ripple feedback. | `boolean` | `true` |
| `handleElevation` | Handle shadow elevation (`true` maps to level `2`; numbers clamp to `0–24`). | `boolean \| number` | `true` |
| `checkedColor` | Track color when checked. | `string` | - |
| `uncheckedColor` | Track color when unchecked. | `string` | - |
| `loadingColor` | Color of the handle loading spinner. | `string` | - |
| `disabled` | Disables activation and focus. | `boolean` | `undefined` |
| `readOnly` | Allows focus and `onClick` notifications while blocking value changes. | `boolean` | `undefined` |
| `loading` | Displays a spinner in the handle (replacing handle icons) and blocks activation. | `boolean` | `false` |
| `beforeChange` | Guard receiving `({ value, previousValue }, done, { signal, event })`; return a boolean or Promise, or call `done`. `false` or rejection cancels the toggle, and repeat activations are blocked while pending. | `SwitchBeforeChange` | - |
| `editMode` | Direct inline switch or deferred popup editing mode. | `'direct' \| 'popup'` | `'direct'` |
| `open` | Controlled visibility of the deferred popup editor. | `boolean` | `undefined` |
| `defaultOpen` | Initial visibility of the deferred popup editor. | `boolean` | `false` |
| `popupContainer` | Mount target for the deferred popup editor. | `string \| HTMLElement \| false` | - |
| `beforeCommit` | Validation guard run before confirming a deferred edit. | `FormBeforeFieldCommit` | - |
| `clearable` | Allows clearing the value in field / popup presentation. | `boolean` | `false` |
| `emptyValue` | Value published when cleared. | `SwitchValue \| null \| (() => SwitchValue \| null)` | `undefined` |
| `emptyValues` | Custom values treated as empty. | `readonly unknown[]` | - |
| `readPretty` | Enables read-pretty presentation. | `boolean` | `undefined` |
| `emptyText` | Placeholder text for empty values in read-pretty mode. | `string` | - |

### Switch Slots

Track text is hidden in the `'line'` variant and `'sm'` size, and `loading` replaces the handle icon.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `checkedText` | `ReactNode` | Content displayed on the track when checked. |
| `uncheckedText` | `ReactNode` | Content displayed on the track when unchecked. |
| `checkedIcon` | `ReactNode` | Icon displayed inside the handle when checked. |
| `uncheckedIcon` | `ReactNode` | Icon displayed inside the handle when unchecked. |
| `renderRead` | `(value: SwitchValue \| null) => ReactNode` | Customizes the `readPretty` view. |

### Switch Events

An allowed pointer or keyboard activation notifies `onClick` first; once accepted, `onValueChange` runs followed by `onChange`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement> \| KeyboardEvent<HTMLButtonElement>) => void` | Invoked first on click, Enter or Space; call `event.preventDefault()` to cancel toggling. |
| `onValueChange` | `(value: SwitchValue \| null) => void` | Invoked first when the toggled value is accepted. |
| `onChange` | `(value: SwitchValue \| null, event: Event) => void` | Invoked after `onValueChange` with the accepted value and originating native event. |
| `onFocus` | `(event: FocusEvent<HTMLButtonElement>) => void` | Fired when the switch button gains focus. |
| `onBlur` | `(event: FocusEvent<HTMLButtonElement>) => void` | Fired when the switch button loses focus. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests a visibility change. |

### Switch Methods

`ref` (typed as `SwitchInstance`) points to the native `HTMLButtonElement` in direct mode, or to the mounted inner switch button inside the deferred popup editor.

## Types

```ts
import {
  Switch,
  type SwitchBeforeChange,
  type SwitchInstance,
  type SwitchProps,
  type SwitchShape,
  type SwitchSize,
  type SwitchValue,
  type SwitchVariant,
} from '@maple-design/ui-react'
```

```ts
export type SwitchValue = string | number | boolean
export type SwitchSize = "sm" | "md" | "lg"
export type SwitchShape = ControlShape
export type SwitchVariant = "default" | "outline" | "tonal" | "line"
export type SwitchInstance = HTMLButtonElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-switch-border-radius` | `var(--mp-sys-radius-pill)` | `border-radius` |
| `--mp-switch-text-color-checked` | `var(--mp-switch-text-color)` | `color` |
| `--mp-switch-disabled-opacity` | `0.5` | `opacity` |
| `--mp-switch-duration` | `var(--mp-sys-motion-duration-standard)` | `transition` |
| `--mp-switch-focus-width` | `2px` | Component styling |
| `--mp-switch-font-size` | `var(--mp-sys-font-size-xs)` | `font-size` |
| `--mp-switch-gap` | `var(--mp-sys-space-2)` | `inset-inline-start`, `padding-inline` |
| `--mp-switch-handle-background-color` | `var(--mp-sys-color-surface-default)` | `background`, `color` |
| `--mp-switch-handle-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-switch-handle-size` | `16px` | `height`, `inset-inline-start`, `padding-inline`, `width` |
| `--mp-switch-height` | `24px` | `height` |
| `--mp-switch-hit-area` | `0px` | `inset` |
| `--mp-switch-line-handle-size` | `20px` | `height`, `inset-inline-start`, `padding-inline`, `width` |
| `--mp-switch-line-height` | `12px` | `height` |
| `--mp-switch-loading-duration` | `1s` | `animation` |
| `--mp-switch-outline-border-color` | `var(--mp-sys-color-content-secondary)` | `background`, `border` |
| `--mp-switch-outline-border-width` | `var(--mp-sys-border-width)` | `border` |
| `--mp-switch-ripple-duration` | `400ms` | `animation` |
| `--mp-switch-ripple-scale` | `2.4` | `transform` |
| `--mp-switch-shadow-color` | `#0003` | Component styling |
| `--mp-switch-size-lg-scale` | `1.2` | `font-size`, `height`, `inset-inline-start`, `min-width`, `padding-inline`, `width` |
| `--mp-switch-size-sm-scale` | `0.8` | `font-size`, `height`, `inset-inline-start`, `min-width`, `padding-inline`, `width` |
| `--mp-switch-status-danger-color` | `var(--mp-sys-color-status-danger)` | `background`, `border-color`, `color` |
| `--mp-switch-status-danger-handle-background-color` | `var(--mp-switch-handle-background-color)` | `background` |
| `--mp-switch-status-danger-handle-color` | `var(--mp-switch-status-danger-color)` | `color` |
| `--mp-switch-status-danger-text-color` | `var(--mp-sys-color-content-on-danger)` | `color` |
| `--mp-switch-status-default-color` | `var(--mp-sys-color-status-default)` | `background`, `border-color`, `color` |
| `--mp-switch-status-default-handle-background-color` | `var(--mp-switch-handle-background-color)`<br>`var(--mp-sys-color-surface-default)` (`:root[maple-theme='dark']`) | `background` |
| `--mp-switch-status-default-handle-color` | `var(--mp-switch-status-default-color)`<br>`var(--mp-sys-color-content-primary)` (`:root[maple-theme='dark']`) | `color` |
| `--mp-switch-status-default-text-color` | `var(--mp-sys-color-content-on-default)` | `color` |
| `--mp-switch-status-info-color` | `var(--mp-sys-color-status-info)` | `background`, `border-color`, `color` |
| `--mp-switch-status-info-handle-background-color` | `var(--mp-switch-handle-background-color)` | `background` |
| `--mp-switch-status-info-handle-color` | `var(--mp-switch-status-info-color)` | `color` |
| `--mp-switch-status-info-text-color` | `var(--mp-sys-color-content-on-info)` | `color` |
| `--mp-switch-status-primary-color` | `var(--mp-sys-color-action-primary)` | `background`, `border-color`, `color` |
| `--mp-switch-status-primary-handle-background-color` | `var(--mp-switch-handle-background-color)` | `background` |
| `--mp-switch-status-primary-handle-color` | `var(--mp-switch-status-primary-color)` | `color` |
| `--mp-switch-status-primary-text-color` | `var(--mp-sys-color-content-on-action)` | `color` |
| `--mp-switch-status-secondary-color` | `var(--mp-sys-color-status-secondary)` | `background`, `border-color`, `color` |
| `--mp-switch-status-secondary-handle-background-color` | `var(--mp-switch-handle-background-color)` | `background` |
| `--mp-switch-status-secondary-handle-color` | `var(--mp-switch-status-secondary-color)` | `color` |
| `--mp-switch-status-secondary-text-color` | `var(--mp-sys-color-content-on-secondary)` | `color` |
| `--mp-switch-status-success-color` | `var(--mp-sys-color-status-success)` | `background`, `border-color`, `color` |
| `--mp-switch-status-success-handle-background-color` | `var(--mp-switch-handle-background-color)` | `background` |
| `--mp-switch-status-success-handle-color` | `var(--mp-switch-status-success-color)` | `color` |
| `--mp-switch-status-success-text-color` | `var(--mp-sys-color-content-on-success)` | `color` |
| `--mp-switch-status-tertiary-color` | `var(--mp-sys-color-status-tertiary)` | `background`, `border-color`, `color` |
| `--mp-switch-status-tertiary-handle-background-color` | `var(--mp-switch-handle-background-color)` | `background` |
| `--mp-switch-status-tertiary-handle-color` | `var(--mp-switch-status-tertiary-color)`<br>`var(--mp-sys-color-content-secondary)` (`:root[maple-theme='dark']`) | `color` |
| `--mp-switch-status-tertiary-text-color` | `var(--mp-sys-color-content-on-tertiary)` | `color` |
| `--mp-switch-status-warning-color` | `var(--mp-sys-color-status-warning)` | `background`, `border-color`, `color` |
| `--mp-switch-status-warning-handle-background-color` | `var(--mp-switch-handle-background-color)` | `background` |
| `--mp-switch-status-warning-handle-color` | `var(--mp-switch-status-warning-color)` | `color` |
| `--mp-switch-status-warning-text-color` | `var(--mp-sys-color-content-on-warning)` | `color` |
| `--mp-switch-text-color` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-switch-tonal-handle-color` | `var(--mp-sys-color-surface-default)` | `color` |
| `--mp-switch-tonal-text-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-switch-tonal-track-background-color` | `var(--mp-sys-color-surface-muted)` | `background` |
| `--mp-switch-tonal-unchecked-handle-background-color` | `var(--mp-sys-color-content-secondary)` | `background` |
| `--mp-switch-track-background-color-active` | `var(--mp-sys-color-accent)` | `background`, `border-color` |
| `--mp-switch-track-background-color` | `var(--mp-sys-color-content-secondary)` | `background` |
| `--mp-switch-track-error-background-color` | `var(--mp-sys-color-content-danger)` | `background`, `border-color` |
| `--mp-switch-width` | `40px` | `min-width` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-switch-border-radius: var(--mp-sys-radius-pill);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Motion

Built-in motion follows `prefers-reduced-motion: reduce`. Reduced motion does not prevent loading-state or close-event updates.

### Track and handle colors

| Variable suffix: --mp-switch- | Default system role | Responsibility |
| ------------------------ | ----------------- | ---------------------------------------- |
| track-background | content-secondary | Ordinary unchecked solid track |
| track-active-background | content-brand | Checked track and keyboard-focus ring |
| track-error-background | content-danger | Interactive error track and tonal error border |
| handle-background | surface-default | Ordinary/checked/error thumb fill |
| handle-color | content-brand | Ordinary/checked/error thumb icon color |
| text-color | surface-default | Text on a solid track |
| checked-text-color | switch-text-color | Checked-track text; error retains existing foreground precedence |
| tonal-track-background | surface-muted | Tonal unchecked-track background |
| tonal-border-color | content-secondary | Tonal unchecked border and thumb fill |
| tonal-text-color | content-secondary | Tonal unchecked-track text |
| tonal-handle-color | surface-default | Tonal unchecked-thumb icon |

Defaults use the corresponding system roles, such as var(--mp-sys-color-content-secondary). Unchecked tonal uses tonal-text-color / tonal-handle-color; override both ordinary and tonal foregrounds when customizing every variant. Interactive error state uses paired text/handle colors, while disabled / loading suppresses error colors. Keep foregrounds readable on custom track colors.
