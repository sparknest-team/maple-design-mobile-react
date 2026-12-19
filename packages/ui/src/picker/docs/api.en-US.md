## Picker API

Import `Picker`, `showPicker` and types `PickerOptions`, `PickerResolvedData`, `PickerResolvedState`, `PickerProps`, `PickerInstance`, `PickerEmits`, `PickerSlots`, `PickerValue`, `PickerSelection`, `PickerColumns`, `PickerFieldNames`, `PickerColumnOption` from `@maple-design/ui-react/picker`. Load `@maple-design/ui-react/picker/style` for wheel and popup styles.

### Picker Props

Each `PickerColumnOption` record accepts `text`, `value` (falling back to its text when omitted), `children`, `disabled`, `className` and `textClassName`. Native `aria-describedby` and `aria-invalid` attributes on the picker root are forwarded to wheel columns and merged with `Form.Item` validation feedback. When React `Activity` reveals a picker again, the wheels restore to the current controlled value or the last committed uncontrolled value without firing selection callbacks.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `readonly PickerValue[]` | `undefined` | Controlled array of wheel values; passing a new array synchronizes candidates, while keeping the same reference allows local candidate edits. |
| `defaultValue` | `readonly PickerValue[]` | `[]` | Initial value array in uncontrolled mode. |
| `columns` | `PickerColumns` | `[]` | Single column of options, array of independent columns, or option tree when `cascade` is enabled. |
| `fieldNames` | `PickerFieldNames` | - | Maps `label` (defaults to `'text'`), `value`, `children` and `disabled` to custom option keys. |
| `disabled` | `boolean` | `false` | Disables wheel scrolling, option selection and confirmation. |
| `selectedValues` | `readonly PickerValue[]` | `[]` | Marks saved values with a check icon while the active wheel row is exposed separately via `aria-selected`. |
| `cascade` | `boolean` | `false` | Derives each subsequent column from the active option's `children`. |
| `columnLabels` | `readonly string[]` | - | Accessible labels in column order; defaults to the picker title plus the 1-based column index. |
| `optionHeight` | `number \| string` | `44` | Height of each option row (defaults to `44px`). |
| `optionCount` | `number \| string` | `6` | Number of visible rows per wheel column. |
| `columnsCount` | `number \| string` | - | Maximum number of visible columns; shows all columns when omitted. |
| `title` | `string` | - | Toolbar title and default dialog accessible name; defaults to the active locale's picker title. |
| `toolbar` | `boolean` | `true` | Shows or hides the top toolbar. |
| `confirmButtonText` | `string` | - | Overrides the localized confirm button text. |
| `cancelButtonText` | `string` | - | Overrides the localized cancel button text. |
| `confirmButtonTextColor` | `string` | - | Custom text color for the built-in confirm button. |
| `cancelButtonTextColor` | `string` | - | Custom text color for the built-in cancel button. |
| `dynamic` | `boolean` | `false` | Renders the picker inside a bottom `Popup` when `true`. |
| `open` | `boolean` | `undefined` | Controlled popup visibility when `dynamic` is enabled. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled popup visibility when `dynamic` is enabled. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Portal mount target for the dynamic popup; pass `false` to render in place. |
| `overlayClosable` | `boolean` | `true` | Allows backdrop clicks to request dismissal in dynamic mode. |
| `escToClose` | `boolean` | `true` | Allows Escape to request dismissal in dynamic mode. |
| `safeArea` | `boolean` | `false` | Applies bottom, left and right safe-area insets in dynamic mode. |

### Picker Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderTitle` | `() => ReactNode` | Custom renderer for the toolbar title slot. |
| `renderConfirm` | `() => ReactNode` | Custom renderer for the confirm control; call `PickerInstance.confirm()` from custom buttons. |
| `renderCancel` | `() => ReactNode` | Custom renderer for the cancel control; call `PickerInstance.cancel()` from custom buttons. |

### Picker Event Callbacks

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

### Picker Instance Methods

`ref` exposes `PickerInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `confirm` | `() => void` | Stops active wheel motion immediately and reports current candidates to `onConfirm`. |
| `cancel` | `() => void` | Stops active wheel motion immediately and reports current candidates to `onCancel`. |

### Imperative Service Methods

Both `Picker.Component` and `showPicker.Component` expose the declarative component. Service calls mount in `document.body` by default; confirm and cancel resolve with `{ state, values, indexes, options }`, while dismissed or superseded calls resolve with `{ state: 'close' }`.

| Method | Signature | Description |
| --- | --- | --- |
| `showPicker` | `(options?: PickerOptions \| PickerColumns) => Promise<PickerResolvedData>` | Opens the imperative picker service; starting a new call closes any active service picker. |
| `Picker.open` | `(options?: PickerOptions \| PickerColumns) => Promise<PickerResolvedData>` | Static alias for `showPicker`. |
| `showPicker.close` | `() => void` | Requests closing the currently active imperative picker. |
| `Picker.close` | `() => void` | Static alias for `showPicker.close`. |
| `Picker.setPropsDefaults` | `(defaults: Partial<PickerProps>) => void` | Configures shared default props for component instances and future service calls (same as `showPicker.setPropsDefaults`). |

### CSS Variables

| Variable | Description |
| --- | --- |
| `--mp-picker-background-color` | Picker surface background. |
| `--mp-picker-mask-background-image` | Top and bottom wheel gradient mask image. |
| `--mp-picker-toolbar-height` | Toolbar height. |
| `--mp-picker-toolbar-padding` | Toolbar padding. |
| `--mp-picker-title-font-size` | Toolbar title font size. |
| `--mp-picker-title-text-color` | Toolbar title text color. |
| `--mp-picker-picked-border` | Top and bottom border around the active center row. |
| `--mp-picker-option-font-size` | Wheel option font size. |
| `--mp-picker-option-padding-horizontal` | Horizontal padding of each wheel option. |
| `--mp-picker-option-text-color` | Inactive option text color. |
| `--mp-picker-option-active-text-color` | Center active option text color. |
| `--mp-picker-option-disabled-text-color` | Disabled option text color. |
| `--mp-picker-option-disabled-opacity` | Disabled option opacity. |
| `--mp-picker-option-check-size` | Size of the saved-value check icon. |
| `--mp-picker-option-check-color` | Color of the saved-value check icon. |
| `--mp-picker-option-check-right` | Inline-end offset of the saved-value check icon. |
| `--mp-picker-transition-duration` | Snap transition duration. |
| `--mp-picker-scroll-easing` | Wheel momentum easing curve. |
