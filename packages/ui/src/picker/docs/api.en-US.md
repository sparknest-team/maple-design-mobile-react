## API

Import `Picker`, `showPicker` and types `PickerOptions`, `PickerResolvedData`, `PickerResolvedState`, `PickerProps`, `PickerInstance`, `PickerEmits`, `PickerSlots`, `PickerValue`, `PickerSelection`, `PickerColumns`, `PickerFieldNames`, `PickerColumnOption` from `@maple-design/ui-react/picker`. Load `@maple-design/ui-react/picker/style` for wheel and popup styles.

### Picker Props

Each `PickerColumnOption` record accepts `text`, `value` (falling back to its text when omitted), `children`, `disabled`, `className` and `textClassName`. Native `aria-describedby` and `aria-invalid` attributes on the picker root are forwarded to wheel columns and merged with `Form.Item` validation feedback. When React `Activity` reveals a picker again, the wheels restore to the current controlled value or the last committed uncontrolled value without firing selection callbacks.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled array of wheel values; passing a new array synchronizes candidates, while keeping the same reference allows local candidate edits. | `readonly PickerValue[]` | `undefined` |
| `defaultValue` | Initial value array in uncontrolled mode. | `readonly PickerValue[]` | `[]` |
| `columns` | Single column of options, array of independent columns, or option tree when `cascade` is enabled. | `PickerColumns` | `[]` |
| `fieldNames` | Maps `label` (defaults to `'text'`), `value`, `children` and `disabled` to custom option keys. | `PickerFieldNames` | - |
| `disabled` | Disables wheel scrolling, option selection and confirmation. | `boolean` | `false` |
| `selectedValues` | Marks saved values with a check icon while the active wheel row is exposed separately via `aria-selected`. | `readonly PickerValue[]` | `[]` |
| `cascade` | Derives each subsequent column from the active option's `children`. | `boolean` | `false` |
| `columnLabels` | Accessible labels in column order; defaults to the picker title plus the 1-based column index. | `readonly string[]` | - |
| `optionHeight` | Height of each option row (defaults to `44px`). | `number \| string` | `44` |
| `optionCount` | Number of visible rows per wheel column. | `number \| string` | `6` |
| `columnsCount` | Maximum number of visible columns; shows all columns when omitted. | `number \| string` | - |
| `title` | Toolbar title and default dialog accessible name; defaults to the active locale's picker title. | `string` | - |
| `toolbar` | Shows or hides the top toolbar. | `boolean` | `true` |
| `confirmButtonText` | Overrides the localized confirm button text. | `string` | - |
| `cancelButtonText` | Overrides the localized cancel button text. | `string` | - |
| `confirmButtonTextColor` | Custom text color for the built-in confirm button. | `string` | - |
| `cancelButtonTextColor` | Custom text color for the built-in cancel button. | `string` | - |
| `dynamic` | Renders the picker inside a bottom `Popup` when `true`. | `boolean` | `false` |
| `open` | Controlled popup visibility when `dynamic` is enabled. | `boolean` | `undefined` |
| `defaultOpen` | Initial uncontrolled popup visibility when `dynamic` is enabled. | `boolean` | `false` |
| `popupContainer` | Portal mount target for the dynamic popup; pass `false` to render in place. | `string \| HTMLElement \| false` | - |
| `overlayClosable` | Allows backdrop clicks to request dismissal in dynamic mode. | `boolean` | `true` |
| `escToClose` | Allows Escape to request dismissal in dynamic mode. | `boolean` | `true` |
| `safeArea` | Applies bottom, left and right safe-area insets in dynamic mode. | `boolean` | `false` |

### Picker Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderTitle` | `() => ReactNode` | Custom renderer for the toolbar title slot. |
| `renderConfirm` | `() => ReactNode` | Custom renderer for the confirm control; call `PickerInstance.confirm()` from custom buttons. |
| `renderCancel` | `() => ReactNode` | Custom renderer for the cancel control; call `PickerInstance.cancel()` from custom buttons. |

### Picker Events

`PickerSelection` passes `(values: PickerValue[], indexes: number[], options: PickerColumnOption[])`. In declarative usage, the component owner controls whether `onConfirm` or `onCancel` closes a dynamic popup.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(values: PickerValue[], indexes: number[], options: PickerColumnOption[]) => void` | Fired when wheel selection changes, before `onValueChange`. |
| `onValueChange` | `(values: PickerValue[]) => void` | Fired with the candidate values array after wheel selection changes. |
| `onConfirm` | `(values: PickerValue[], indexes: number[], options: PickerColumnOption[]) => void` | Fired with current wheel candidates when confirming via toolbar or `confirm()`. |
| `onCancel` | `(values: PickerValue[], indexes: number[], options: PickerColumnOption[]) => void` | Fired with current wheel candidates when cancelling via toolbar or `cancel()`. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the dynamic popup requests to open or close. |
| `onOpen` | `() => void` | Fired when the dynamic popup begins opening. |
| `onOpened` | `() => void` | Fired when the dynamic popup finishes opening. |
| `onClose` | `() => void` | Fired when the dynamic popup begins closing. |
| `onClosed` | `() => void` | Fired when the dynamic popup finishes closing. |
| `onClickOverlay` | `(event: MouseEvent) => void` | Fired with the native `MouseEvent` when clicking the dynamic popup backdrop. |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | Fired with the native `KeyboardEvent` when pressing Escape in the dynamic popup. |

### Picker Methods

`ref` exposes `PickerInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `confirm` | `() => void` | Stops active wheel motion immediately and reports current candidates to `onConfirm`. |
| `cancel` | `() => void` | Stops active wheel motion immediately and reports current candidates to `onCancel`. |

### Picker Service

Both `Picker.Component` and `showPicker.Component` expose the declarative component. Service calls mount in `document.body` by default; confirm and cancel resolve with `{ state, values, indexes, options }`, while dismissed or superseded calls resolve with `{ state: 'close' }`.

| Method | Signature | Description |
| --- | --- | --- |
| `showPicker` | `(options?: PickerOptions \| PickerColumns) => Promise<PickerResolvedData>` | Opens the imperative picker service; starting a new call closes any active service picker. |
| `Picker.open` | `(options?: PickerOptions \| PickerColumns) => Promise<PickerResolvedData>` | Static alias for `showPicker`. |
| `showPicker.close` | `() => void` | Requests closing the currently active imperative picker. |
| `Picker.close` | `() => void` | Static alias for `showPicker.close`. |
| `Picker.setPropsDefaults` | `(defaults: Partial<PickerProps>) => void` | Configures shared default props for component instances and future service calls (same as `showPicker.setPropsDefaults`). |

## Types

```ts
import {
  showPicker,
  Picker,
  type PickerColumnOption,
  type PickerColumns,
  type PickerEmits,
  type PickerFieldNames,
  type PickerInstance,
  type PickerOptions,
  type PickerProps,
  type PickerResolvedData,
  type PickerResolvedState,
  type PickerSelection,
  type PickerSlots,
  type PickerValue,
} from '@maple-design/ui-react'
```

```ts
export type PickerValue = string | number
export type PickerColumns = readonly PickerColumnOption[] | readonly (readonly PickerColumnOption[])[]
export type PickerSelection = [values: PickerValue[], indexes: number[], options: PickerColumnOption[]]
export type PickerResolvedState = "confirm" | "cancel" | "close"
```

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-picker-background-color` | `var(--mp-sys-color-surface-page)` | `background`, `background-image` |
| `--mp-picker-mask-background-image` | `linear-gradient(180deg, color-mix(in srgb, var(--mp-picker-background-color) 90%, transparent), color-mix(in srgb, var(--mp-picker-background-color) 40%, transparent)), linear-gradient(0deg, color-mix(in srgb, var(--mp-picker-background-color) 90%, transparent), color-mix(in srgb, var(--mp-picker-background-color) 40%, transparent))` | `background-image` |
| `--mp-picker-option-text-color-active` | `var(--mp-picker-option-text-color)` | `color` |
| `--mp-picker-option-check-color` | `var(--mp-sys-color-action-primary)` | `color` |
| `--mp-picker-option-check-right` | `12px` | `inset-inline-end` |
| `--mp-picker-option-check-size` | `18px` | `font-size` |
| `--mp-picker-option-disabled-opacity` | `0.5` | `opacity` |
| `--mp-picker-option-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-picker-option-font-size` | `var(--mp-font-size-lg)` | `font-size` |
| `--mp-picker-option-padding-horizontal` | `28px` | `padding` |
| `--mp-picker-option-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-picker-picked-border` | `1px solid var(--mp-sys-color-border-default)` | `border-bottom`, `border-top` |
| `--mp-picker-scroll-easing` | `cubic-bezier(0.23, 1, 0.68, 1)` | `transition-timing-function` |
| `--mp-picker-title-font-size` | `var(--mp-font-size-lg)` | `font-size` |
| `--mp-picker-title-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-picker-toolbar-height` | `44px` | `height` |
| `--mp-picker-toolbar-padding` | `0 4px` | `padding` |
| `--mp-picker-transition-duration` | `250ms` | `transition` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-picker-background-color: var(--mp-sys-color-surface-page);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
