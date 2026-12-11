## TimeRange API

Import `TimeRange` (with `TimeRange.Picker`), `TimeRangePicker` and types `TimeRangeProps`, `TimeRangePickerProps`, `TimeRangeInstance`, `TimeRangePickerInstance`, `TimeRangePickerActions` from `@maple-design/ui-react/time-range`. Import `@maple-design/ui-react/time-range/style` for component styles.

### TimeRange Props

Supplying the `value` prop opts the field into controlled mode even when its value is `undefined`; omit `value` and set `defaultValue` for uncontrolled usage. In direct mode, read-only inputs remain focusable, and focusing or clicking them preserves the panel's active endpoint; if an `emptyValue` factory or `onClear` callback synchronously replaces the value, disables the field or unmounts it, that clear is cancelled; a disabled native `fieldset` closes the direct time panel and discards uncommitted drafts (controls inside the first `legend` follow the native HTML exception); when viewport space is limited, the direct popup scrolls internally while keeping its bottom actions visible. Cancelling the popup editor stops pending wheel motion and discards uncommitted selections.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `(TimeValue \| undefined)[] \| null \| undefined` | - | Controlled start and end time tuple. |
| `defaultValue` | `(TimeValue \| undefined)[]` | - | Initial time range tuple in uncontrolled mode. |
| `rangeGrouping` | `'part' \| 'endpoint'` | `'part'` | Arranges range selection by logical part or by start/end endpoint. |
| `showNextDay` | `boolean` | `false` | Displays a next-day indicator for overnight time ranges. |
| `separator` | `string` | `' ~ '` | Plain-text separator rendered between start and end values. |
| `placeholder` | `string \| readonly string[]` | - | Placeholder string or `[start, end]` placeholder tuple. |
| `format` | `string` | `'HH:mm:ss'` | Display and output time format pattern. |
| `use12Hours` | `boolean` | `false` | Enables 12-hour (AM/PM) presentation. |
| `timeFields` | `readonly TimePickerField[]` | - | Configures visible wheel columns. |
| `step` | `TimeStep` | - | Hour, minute and second step increments. |
| `min` | `string` | - | Inclusive earliest selectable time bound. |
| `max` | `string` | - | Inclusive latest selectable time bound. |
| `disabledHours` | `TimeDisabledRules['disabledHours']` | - | Returns disabled hour numbers. |
| `disabledMinutes` | `TimeDisabledRules['disabledMinutes']` | - | Returns disabled minute numbers. |
| `disabledSeconds` | `TimeDisabledRules['disabledSeconds']` | - | Returns disabled second numbers. |
| `hideDisabledOptions` | `boolean` | `false` | Hides disabled hour, minute and second choices from the wheels. |
| `showNowButton` | `boolean` | `true` | Shows the "Now" shortcut button in the panel footer. |
| `editMode` | `'popup' \| 'direct'` | `'popup'` | Mobile popup or anchored direct dropdown editing mode. |
| `open` | `boolean` | `undefined` | Controlled editor open state. |
| `defaultOpen` | `boolean` | `false` | Initial editor open state in uncontrolled mode. |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | Pointer click target that opens the panel: the whole field or only the suffix icon. |
| `inputEditable` | `boolean` | `false` | Allows typing time values directly in `editMode="direct"`. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mount container (takes precedence over `popupProps.popupContainer`, including `false` for inline mounting). |
| `popupProps` | `TimePopupPresentationProps<Partial<TriggerProps>>` | - | Direct dropdown presentation props (can observe `onOpen` and `onClose`; manage `open` and `onOpenChange` on the field). |
| `timeRangePickerProps` | `TimePanelPresentationProps<TimeRangePickerProps>` | - | Hosted `TimeRangePicker` presentation props (supply model, rules and events on the field). |
| `pickerProps` | `TimeWheelPresentationProps<PickerProps>` | - | Presentation props forwarded to the inner `Picker` wheels. |
| `beforeCommit` | `CommitGuard<TimeRangeModelValue>` | - | Commit guard receiving `({ value, previousValue }, done, { signal })` before an explicit editor save. |
| `clearable` | `boolean` | `false` | Enables the clear button. |
| `emptyValue` | `TimeRangeModelValue \| (() => TimeRangeModelValue)` | `undefined` | Value or factory written when cleared. |
| `emptyValues` | `readonly unknown[]` | `[undefined, null, '']` | Incoming values treated as empty. |
| `disabled` | `boolean` | `undefined` | Disables field edits and opening the editor. |
| `readOnly` | `boolean` | `undefined` | Makes the field read-only. |
| `readPretty` | `boolean` | `undefined` | Renders formatted read-pretty text. |
| `emptyText` | `string` | `'-'` | Empty placeholder text in `readPretty` mode. |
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

### TimeRange Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `prefix` | `ReactNode` | Leading field content. |
| `suffix` | `ReactNode` | Trailing field content. |
| `renderSeparator` | `() => ReactNode` | Customizes the separator node between start and end inputs. |
| `renderSelected` | `() => ReactNode` | Customizes the selected range display inside the field. |
| `renderSuffixIcon` | `(scope: TimeSuffixIconScope) => ReactNode` | Customizes the trailing trigger icon. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Customizes the clear button icon. |
| `renderRead` | `(scope: { value: TimeRangeModelValue; text: string }) => ReactNode` | Customizes formatted `readPretty` content. |
| `renderExtra` | `() => ReactNode` | Customizes supplementary footer content inside the range panel. |
| `renderActions` | `(actions: TimeRangePickerActions) => ReactNode` | Customizes panel action controls; use `actions.canConfirm` to disable unavailable confirmation. |

### TimeRange Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: TimeRangeModelValue) => void` | Fired when the committed time range updates. |
| `onChange` | `(value: TimeRangeModelValue, dates: (Date \| undefined)[] \| undefined) => void` | Fired when the committed time range changes. |
| `onSelect` | `(value: (string \| undefined)[], dates: (Date \| undefined)[]) => void` | Fired on draft wheel selection changes. |
| `onClear` | `() => void` | Fired when the clear operation runs. |
| `onOpenChange` | `(open: boolean) => void` | Reports an editor open or close request. |

### TimeRange Instance Methods

`ref` exposes `TimeRangeInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the range endpoint (`0` for start, `1` for end; defaults to `0`). |
| `blur` | `() => void` | Blurs the active endpoint input or delayed popup editor. |

### TimeRangePicker Props

Passing `value={undefined}` keeps standalone `TimeRangePicker` (`TimeRange.Picker`) in controlled mode with an empty model. Its `ref` (typed as `TimeRangePickerInstance`) points to the root `HTMLDivElement`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `(TimeValue \| undefined)[]` | - | Controlled time range tuple. |
| `defaultValue` | `(TimeValue \| undefined)[]` | - | Initial time range tuple in uncontrolled mode. |
| `disableConfirm` | `boolean` | `false` | Commits valid selections immediately when `true`; set `false` for explicit confirmation. |
| `rangeGrouping` | `'part' \| 'endpoint'` | `'part'` | Arranges range selection by logical part or by endpoint. |
| `showNextDay` | `boolean` | `false` | Shows the next-day indicator for overnight time ranges. |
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

### TimeRangePicker Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | Custom extra content rendered in the panel. |
| `renderActions` | `(actions: TimeRangePickerActions) => ReactNode` | Custom action footer renderer receiving `{ value, canConfirm, nowDisabled, selectNow, confirm }`. |

### TimeRangePicker Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string[]) => void` | Fired when a committed range update occurs. |
| `onSelect` | `(value: (string \| undefined)[], dates: (Date \| undefined)[]) => void` | Fired on draft wheel selection. |
| `onChange` | `(value: string[], dates: Date[]) => void` | Fired when the committed range changes. |
| `onConfirm` | `(value: string[], dates: Date[]) => void` | Fired on valid confirmation. |
