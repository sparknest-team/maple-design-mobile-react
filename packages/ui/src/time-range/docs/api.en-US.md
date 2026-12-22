## API

Import `TimeRange` (with `TimeRange.Picker`), `TimeRangePicker` and types `TimeRangeProps`, `TimeRangePickerProps`, `TimeRangeInstance`, `TimeRangePickerInstance`, `TimeRangePickerActions` from `@maple-design/ui-react/time-range`. Import `@maple-design/ui-react/time-range/style` for component styles.

### TimeRange Props

Supplying the `value` prop opts the field into controlled mode even when its value is `undefined`; omit `value` and set `defaultValue` for uncontrolled usage. In direct mode, read-only inputs remain focusable, and focusing or clicking them preserves the panel's active endpoint; if an `emptyValue` factory or `onClear` callback synchronously replaces the value, disables the field or unmounts it, that clear is cancelled; a disabled native `fieldset` closes the direct time panel and discards uncommitted drafts (controls inside the first `legend` follow the native HTML exception); when viewport space is limited, the direct popup scrolls internally while keeping its bottom actions visible. Cancelling the popup editor stops pending wheel motion and discards uncommitted selections.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled start and end time tuple. | `(TimeValue \| undefined)[] \| null \| undefined` | - |
| `defaultValue` | Initial time range tuple in uncontrolled mode. | `(TimeValue \| undefined)[]` | - |
| `rangeGrouping` | Arranges range selection by logical part or by start/end endpoint. | `'part' \| 'endpoint'` | `'part'` |
| `showNextDay` | Displays a next-day indicator for overnight time ranges. | `boolean` | `false` |
| `separator` | Plain-text separator rendered between start and end values. | `string` | `' ~ '` |
| `placeholder` | Placeholder string or `[start, end]` placeholder tuple. | `string \| readonly string[]` | - |
| `format` | Display and output time format pattern. | `string` | `'HH:mm:ss'` |
| `use12Hours` | Enables 12-hour (AM/PM) presentation. | `boolean` | `false` |
| `timeFields` | Configures visible wheel columns. | `readonly TimePickerField[]` | - |
| `step` | Hour, minute and second step increments. | `TimeStep` | - |
| `min` | Inclusive earliest selectable time bound. | `string` | - |
| `max` | Inclusive latest selectable time bound. | `string` | - |
| `disabledHours` | Returns disabled hour numbers. | `TimeDisabledRules['disabledHours']` | - |
| `disabledMinutes` | Returns disabled minute numbers. | `TimeDisabledRules['disabledMinutes']` | - |
| `disabledSeconds` | Returns disabled second numbers. | `TimeDisabledRules['disabledSeconds']` | - |
| `hideDisabledOptions` | Hides disabled hour, minute and second choices from the wheels. | `boolean` | `false` |
| `showNowButton` | Shows the "Now" shortcut button in the panel footer. | `boolean` | `true` |
| `editMode` | Mobile popup or anchored direct dropdown editing mode. | `'popup' \| 'direct'` | `'popup'` |
| `open` | Controlled editor open state. | `boolean` | `undefined` |
| `defaultOpen` | Initial editor open state in uncontrolled mode. | `boolean` | `false` |
| `openTriggerTarget` | Pointer click target that opens the panel: the whole field or only the suffix icon. | `'field' \| 'icon'` | `'field'` |
| `inputEditable` | Allows typing time values directly in `editMode="direct"`. | `boolean` | `false` |
| `popupContainer` | Mount container (takes precedence over `popupProps.popupContainer`, including `false` for inline mounting). | `string \| HTMLElement \| false` | - |
| `popupProps` | Direct dropdown presentation props (can observe `onOpen` and `onClose`; manage `open` and `onOpenChange` on the field). | `TimePopupPresentationProps<Partial<TriggerProps>>` | - |
| `timeRangePickerProps` | Hosted `TimeRangePicker` presentation props (supply model, rules and events on the field). | `TimePanelPresentationProps<TimeRangePickerProps>` | - |
| `pickerProps` | Presentation props forwarded to the inner `Picker` wheels. | `TimeWheelPresentationProps<PickerProps>` | - |
| `beforeCommit` | Commit guard receiving `({ value, previousValue }, done, { signal })` before an explicit editor save. | `CommitGuard<TimeRangeModelValue>` | - |
| `clearable` | Enables the clear button. | `boolean` | `false` |
| `emptyValue` | Value or factory written when cleared. | `TimeRangeModelValue \| (() => TimeRangeModelValue)` | `undefined` |
| `emptyValues` | Incoming values treated as empty. | `readonly unknown[]` | `[undefined, null, '']` |
| `disabled` | Disables field edits and opening the editor. | `boolean` | `undefined` |
| `readOnly` | Makes the field read-only. | `boolean` | `undefined` |
| `readPretty` | Renders formatted read-pretty text. | `boolean` | `undefined` |
| `emptyText` | Empty placeholder text in `readPretty` mode. | `string` | `'-'` |
| `size` | Size scale applied to both the direct field and delayed editor trigger. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Direct field decorator variant. | `'outline' \| 'filled' \| 'standard'` | `'outline'` |
| `hint` | Enables floating hint presentation on the direct field. | `boolean` | `false` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | Shows loading feedback while keeping the editor trigger available. | `boolean` | `false` |
| `loadingMode` | Loading indicator style. | `'default' \| 'line'` | `'default'` |

### TimeRange Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `prefix` | `ReactNode` | Leading field content. |
| `suffix` | `ReactNode` | Trailing field content. |
| `renderSeparator` | `() => ReactNode` | Customizes the separator node between start and end inputs. |
| `renderSelected` | `() => ReactNode` | Customizes the selected range display inside the field. |
| `renderSuffixIcon` | `(scope: TimeSuffixIconSlotProps) => ReactNode` | Customizes the trailing trigger icon. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Customizes the clear button icon. |
| `renderRead` | `(scope: { value: TimeRangeModelValue; text: string }) => ReactNode` | Customizes formatted `readPretty` content. |
| `renderExtra` | `() => ReactNode` | Customizes supplementary footer content inside the range panel. |
| `renderActions` | `(actions: TimeRangePickerActions) => ReactNode` | Customizes panel action controls; use `actions.canConfirm` to disable unavailable confirmation. |

### TimeRange Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: TimeRangeModelValue) => void` | Fired when the committed time range updates. |
| `onChange` | `(value: TimeRangeModelValue, dates: (Date \| undefined)[] \| undefined) => void` | Fired when the committed time range changes. |
| `onSelect` | `(value: (string \| undefined)[], dates: (Date \| undefined)[]) => void` | Fired on draft wheel selection changes. |
| `onClear` | `() => void` | Fired when the clear operation runs. |
| `onOpenChange` | `(open: boolean) => void` | Reports an editor open or close request. |

### TimeRange Methods

`ref` exposes `TimeRangeInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the range endpoint (`0` for start, `1` for end; defaults to `0`). |
| `blur` | `() => void` | Blurs the active endpoint input or delayed popup editor. |

### TimeRangePicker Props

Passing `value={undefined}` keeps standalone `TimeRangePicker` (`TimeRange.Picker`) in controlled mode with an empty model. Its `ref` (typed as `TimeRangePickerInstance`) points to the root `HTMLDivElement`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled time range tuple. | `(TimeValue \| undefined)[]` | - |
| `defaultValue` | Initial time range tuple in uncontrolled mode. | `(TimeValue \| undefined)[]` | - |
| `disableConfirm` | Commits valid selections immediately when `true`; set `false` for explicit confirmation. | `boolean` | `false` |
| `rangeGrouping` | Arranges range selection by logical part or by endpoint. | `'part' \| 'endpoint'` | `'part'` |
| `showNextDay` | Shows the next-day indicator for overnight time ranges. | `boolean` | `false` |
| `format` | Time format pattern. | `string` | `'HH:mm:ss'` |
| `use12Hours` | Enables 12-hour presentation. | `boolean` | `false` |
| `timeFields` | Configures visible wheel columns. | `readonly TimePickerField[]` | - |
| `step` | Hour, minute and second step increments. | `TimeStep` | - |
| `min` | Inclusive minimum time bound. | `string` | - |
| `max` | Inclusive maximum time bound. | `string` | - |
| `disabledHours` | Returns disabled hours. | `TimeDisabledRules['disabledHours']` | - |
| `disabledMinutes` | Returns disabled minutes. | `TimeDisabledRules['disabledMinutes']` | - |
| `disabledSeconds` | Returns disabled seconds. | `TimeDisabledRules['disabledSeconds']` | - |
| `hideDisabledOptions` | Hides disabled wheel choices. | `boolean` | `false` |
| `showNowButton` | Displays the "Now" action button. | `boolean` | `true` |
| `disabled` | Disables wheel interaction and actions. | `boolean` | `false` |
| `readOnly` | Makes the panel read-only. | `boolean` | `false` |
| `elevation` | Card shadow elevation on the standalone panel. | `boolean \| number` | `false` |
| `pickerProps` | Wheel presentation settings forwarded to `Picker`. | `TimeWheelPresentationProps<PickerProps>` | - |

### TimeRangePicker Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | Custom extra content rendered in the panel. |
| `renderActions` | `(actions: TimeRangePickerActions) => ReactNode` | Custom action footer renderer receiving `{ value, canConfirm, nowDisabled, selectNow, confirm }`. |

### TimeRangePicker Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string[]) => void` | Fired when a committed range update occurs. |
| `onSelect` | `(value: (string \| undefined)[], dates: (Date \| undefined)[]) => void` | Fired on draft wheel selection. |
| `onChange` | `(value: string[], dates: Date[]) => void` | Fired when the committed range changes. |
| `onConfirm` | `(value: string[], dates: Date[]) => void` | Fired on valid confirmation. |

## Types

```ts
import {
  TimeRange,
  TimeRangePicker,
  type TimePickerField,
  type TimeRangeActionsSlotProps,
  type TimeRangeEditMode,
  type TimeRangeEmits,
  type TimeRangeExpose,
  type TimeRangeInstance,
  type TimeRangeModelValue,
  type TimeRangePickerActions,
  type TimeRangePickerEmits,
  type TimeRangePickerInstance,
  type TimeRangePickerProps,
  type TimeRangePickerSlots,
  type TimeRangeProps,
  type TimeRangeReadSlotProps,
  type TimeRangeSlots,
} from '@maple-design/ui-react'
```

```ts
export type TimeRangePickerInstance = HTMLDivElement
export type TimeRangeReadSlotProps = Parameters<NonNullable<TimeRangeProps["renderRead"]>>[0]
export type TimeRangeActionsSlotProps = Parameters<NonNullable<TimeRangeProps["renderActions"]>>[0]
export type TimeRangeEditMode = NonNullable<TimeRangeProps["editMode"]>
export type TimeRangeModelValue = (TimeValue | undefined)[] | null | undefined
```

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-time-range-picker-background-color` | `var(--mp-sys-color-surface-overlay)` | `background`, `background-image` |
| `--mp-time-range-picker-border-radius` | `var(--mp-time-picker-border-radius, 4px)` | `border-radius` |
| `--mp-time-range-picker-column-label-height` | `var(--mp-internal-temporal-panel-column-label-height)` | `height` |
| `--mp-time-range-picker-next-day-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-time-range-title-font-size` | `var(--mp-picker-title-font-size, 16px)` | `font-size` |
| `--mp-time-range-title-text-color` | `var(--mp-picker-title-text-color, #555)` | `color` |
| `--mp-time-range-toolbar-height` | `var(--mp-picker-toolbar-height, 44px)` | `height` |
| `--mp-time-range-toolbar-padding` | `var(--mp-picker-toolbar-padding, 0 4px)` | `padding` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-time-range-picker-background-color: var(--mp-sys-color-surface-overlay);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
