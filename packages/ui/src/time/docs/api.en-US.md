## Time API

Import `Time` (with `Time.Picker`), `TimePicker` and types `TimeProps`, `TimePickerProps`, `TimeInstance`, `TimePickerInstance`, `TimePickerActions` from `@maple-design/ui-react/time`. Import `@maple-design/ui-react/time/style` for component styles.

### Time Props

Supplying the `value` prop opts the field into controlled mode even when its value is `undefined`; omit `value` and set `defaultValue` for uncontrolled usage. In direct editing, if an `emptyValue` factory or `onClear` callback synchronously replaces the value, disables the field or unmounts it, that clear is cancelled; a disabled native `fieldset` closes the direct time panel and discards uncommitted drafts (controls inside the first `legend` follow the native HTML exception); when viewport space is limited, the direct popup scrolls internally while keeping its bottom actions visible. Cancelling the popup editor stops active wheel motion and discards uncommitted draft selections, and when `hideDisabledOptions` hides disabled choices, the wheel preserves keyboard focus and keeps the current value selected if still valid.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `TimeValue \| null \| undefined` | - | Controlled time value (formatted string, timestamp number or `Date`). |
| `defaultValue` | `TimeValue` | - | Initial time value in uncontrolled mode. |
| `format` | `string` | `'HH:mm:ss'` | Display and output time format pattern. |
| `use12Hours` | `boolean` | `false` | Enables 12-hour (AM/PM) presentation. |
| `timeFields` | `readonly TimePickerField[]` | - | Explicitly configures visible wheel columns. |
| `step` | `TimeStep` | - | Hour, minute and second step increments. |
| `min` | `string` | - | Inclusive earliest selectable time bound. |
| `max` | `string` | - | Inclusive latest selectable time bound. |
| `disabledHours` | `TimeDisabledRules['disabledHours']` | - | Returns disabled hour numbers. |
| `disabledMinutes` | `TimeDisabledRules['disabledMinutes']` | - | Returns disabled minute numbers. |
| `disabledSeconds` | `TimeDisabledRules['disabledSeconds']` | - | Returns disabled second numbers. |
| `hideDisabledOptions` | `boolean` | `false` | Hides disabled hour, minute and second choices from the wheels. |
| `disableConfirm` | `boolean` | `false` | Commits valid wheel choices immediately without requiring confirmation. |
| `showNowButton` | `boolean` | `true` | Shows the "Now" shortcut button in the panel footer. |
| `editMode` | `'popup' \| 'direct'` | `'popup'` | Mobile popup or anchored direct dropdown editing mode. |
| `open` | `boolean` | `undefined` | Controlled editor open state. |
| `defaultOpen` | `boolean` | `false` | Initial editor open state in uncontrolled mode. |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | Pointer click target that opens the panel: the whole field or only the suffix icon. |
| `inputEditable` | `boolean` | `false` | Allows typing time text directly in `editMode="direct"`. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mount container (takes precedence over `popupProps.popupContainer`, including `false` for inline mounting). |
| `popupProps` | `TimePopupPresentationProps<Partial<TriggerProps>>` | - | Direct dropdown presentation props (can observe `onOpen` and `onClose`; manage `open` and `onOpenChange` on the field). |
| `timePickerProps` | `TimePanelPresentationProps<TimePickerProps>` | - | Hosted `TimePicker` presentation props (supply model, rules and events on the field). |
| `pickerProps` | `TimeWheelPresentationProps<PickerProps>` | - | Presentation props forwarded to the inner `Picker` wheels. |
| `beforeCommit` | `CommitGuard<TimeModelValue>` | - | Commit guard receiving `({ value, previousValue }, done, { signal })` before an explicit editor save. |
| `clearable` | `boolean` | `false` | Enables the clear button. |
| `emptyValue` | `TimeModelValue \| (() => TimeModelValue)` | `undefined` | Value or factory written when cleared. |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, '']` | Incoming values treated as empty. |
| `disabled` | `boolean` | `undefined` | Disables field edits and opening the editor. |
| `readOnly` | `boolean` | `undefined` | Makes the field read-only. |
| `readPretty` | `boolean` | `undefined` | Renders formatted read-pretty text. |
| `emptyText` | `string` | `'-'` | Empty placeholder text in `readPretty` mode. |
| `placeholder` | `string` | - | Field placeholder text when empty. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Size scale applied to both the direct field and delayed editor trigger. |
| `variant` | `'outline' \| 'filled' \| 'standard'` | `'outline'` | Direct field decorator variant. |
| `hint` | `boolean` | `false` | Enables floating hint presentation on the direct field. |
| `line` | `boolean` | `true` | Shows the bottom line in the `'standard'` variant. |
| `error` | `boolean` | `undefined` | Applies error state styling. |
| `loading` | `boolean` | `false` | Shows loading feedback while keeping the editor trigger available. |
| `loadingMode` | `'default' \| 'line'` | `'default'` | Loading indicator style. |
| `textColor` | `string` | - | Custom field text color. |
| `focusColor` | `string` | - | Custom focused accent color. |
| `blurColor` | `string` | - | Custom unfocused border/underline color. |

### Time Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `prefix` | `ReactNode` | Leading field content. |
| `suffix` | `ReactNode` | Trailing field content. |
| `renderSelected` | `() => ReactNode` | Customizes the selected value display inside the field. |
| `renderSuffixIcon` | `(scope: TimeSuffixIconScope) => ReactNode` | Customizes the trailing time trigger icon. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Customizes the clear button icon. |
| `renderRead` | `(scope: { value: TimeModelValue; text: string }) => ReactNode` | Customizes formatted `readPretty` content. |
| `renderExtra` | `() => ReactNode` | Customizes supplementary footer content inside the time panel. |
| `renderActions` | `(actions: TimePickerActions) => ReactNode` | Customizes panel action controls; use `actions.canConfirm` to disable confirmation when invalid. |

### Time Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: TimeModelValue) => void` | Fired when the committed time value updates. |
| `onChange` | `(value: TimeModelValue, date: Date \| undefined) => void` | Fired when the committed time value changes. |
| `onSelect` | `(value: string, date: Date) => void` | Fired on draft wheel selection changes. |
| `onConfirm` | `(value: string, date: Date) => void` | Fired when a valid time selection is confirmed. |
| `onClear` | `() => void` | Fired when the clear operation runs. |
| `onOpenChange` | `(open: boolean) => void` | Reports an editor open or close request. |

### Time Instance Methods

`ref` exposes `TimeInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the direct input or delayed trigger (for range fields, `0` targets start and `1` targets end). |
| `blur` | `() => void` | Blurs the field and closes the direct dropdown panel. |

### TimePicker Props

Passing `value={undefined}` keeps standalone `TimePicker` (`Time.Picker`) in controlled mode with an empty model. Its `ref` (typed as `TimePickerInstance`) points to the root `HTMLDivElement`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `TimeValue` | - | Controlled time value. |
| `defaultValue` | `TimeValue` | - | Initial time value in uncontrolled mode. |
| `disableConfirm` | `boolean` | `false` | Commits valid selections immediately when `true`; set `false` for explicit confirmation. |
| `format` | `string` | `'HH:mm:ss'` | Time format pattern. |
| `use12Hours` | `boolean` | `false` | Enables 12-hour presentation. |
| `timeFields` | `readonly TimePickerField[]` | - | Configures visible wheel columns. |
| `step` | `TimeStep` | - | Hour, minute and second step increments. |
| `min` | `string` | - | Inclusive minimum time bound. |
| `max` | `string` | - | Inclusive maximum time bound. |
| `disabledHours` | `TimeDisabledRules['disabledHours']` | - | Returns disabled hours. |
| `disabledMinutes` | `TimeDisabledRules['disabledMinutes']` | - | Returns disabled minutes. |
| `disabledSeconds` | `TimeDisabledRules['disabledSeconds']` | - | Returns disabled seconds. |
| `hideDisabledOptions` | `boolean` | `false` | Hides disabled wheel choices. |
| `showNowButton` | `boolean` | `true` | Displays the "Now" action button. |
| `disabled` | `boolean` | `false` | Disables wheel interaction and actions. |
| `readOnly` | `boolean` | `false` | Makes the panel read-only. |
| `elevation` | `boolean \| number` | `false` | Card shadow elevation on the standalone panel. |
| `pickerProps` | `TimeWheelPresentationProps<PickerProps>` | - | Wheel presentation settings forwarded to `Picker`. |

### TimePicker Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | Custom extra content rendered in the panel. |
| `renderActions` | `(actions: TimePickerActions) => ReactNode` | Custom action footer renderer receiving `{ value, canConfirm, nowDisabled, selectNow, confirm }`. |

### TimePicker Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string) => void` | Fired when a committed model update occurs. |
| `onSelect` | `(value: string, date: Date) => void` | Fired on draft wheel selection. |
| `onChange` | `(value: string, date: Date) => void` | Fired when the committed value changes. |
| `onConfirm` | `(value: string, date: Date) => void` | Fired on valid confirmation. |
