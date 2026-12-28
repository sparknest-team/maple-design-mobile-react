## API

Import `Time` (with `Time.Picker`), `TimePicker` and types `TimeProps`, `TimePickerProps`, `TimeInstance`, `TimePickerInstance`, `TimePickerActions` from `@maple-design/ui-react/time`. Import `@maple-design/ui-react/time/style` for component styles.

### Time Props

Supplying the `value` prop opts the field into controlled mode even when its value is `undefined`; omit `value` and set `defaultValue` for uncontrolled usage. In direct editing, if an `emptyValue` factory or `onClear` callback synchronously replaces the value, disables the field or unmounts it, that clear is cancelled; a disabled native `fieldset` closes the direct time panel and discards uncommitted drafts (controls inside the first `legend` follow the native HTML exception); when viewport space is limited, the direct popup scrolls internally while keeping its bottom actions visible. Cancelling the popup editor stops active wheel motion and discards uncommitted draft selections, and when `hideDisabledOptions` hides disabled choices, the wheel preserves keyboard focus and keeps the current value selected if still valid.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled time value (formatted string, timestamp number or `Date`). | `TimeValue \| null \| undefined` | - |
| `defaultValue` | Initial time value in uncontrolled mode. | `TimeValue` | - |
| `format` | Display and output time format pattern. | `string` | `'HH:mm:ss'` |
| `use12Hours` | Enables 12-hour (AM/PM) presentation. | `boolean` | `false` |
| `timeFields` | Explicitly configures visible wheel columns. | `readonly TimePickerField[]` | - |
| `step` | Hour, minute and second step increments. | `TimeStep` | - |
| `min` | Inclusive earliest selectable time bound. | `string` | - |
| `max` | Inclusive latest selectable time bound. | `string` | - |
| `disabledHours` | Returns disabled hour numbers. | `TimeDisabledRules['disabledHours']` | - |
| `disabledMinutes` | Returns disabled minute numbers. | `TimeDisabledRules['disabledMinutes']` | - |
| `disabledSeconds` | Returns disabled second numbers. | `TimeDisabledRules['disabledSeconds']` | - |
| `hideDisabledOptions` | Hides disabled hour, minute and second choices from the wheels. | `boolean` | `false` |
| `disableConfirm` | Commits valid wheel choices immediately without requiring confirmation. | `boolean` | `false` |
| `showNowButton` | Shows the "Now" shortcut button in the panel footer. | `boolean` | `true` |
| `editMode` | Mobile popup or anchored direct dropdown editing mode. | `'popup' \| 'direct'` | `'popup'` |
| `open` | Controlled editor open state. | `boolean` | `undefined` |
| `defaultOpen` | Initial editor open state in uncontrolled mode. | `boolean` | `false` |
| `openTriggerTarget` | Pointer click target that opens the panel: the whole field or only the suffix icon. | `'field' \| 'icon'` | `'field'` |
| `inputEditable` | Allows typing time text directly in `editMode="direct"`. | `boolean` | `false` |
| `popupContainer` | Mount container (takes precedence over `popupProps.popupContainer`, including `false` for inline mounting). | `string \| HTMLElement \| false` | - |
| `popupProps` | Direct dropdown presentation props (can observe `onOpen` and `onClose`; manage `open` and `onOpenChange` on the field). | `TimePopupPresentationProps<Partial<TriggerProps>>` | - |
| `timePickerProps` | Hosted `TimePicker` presentation props (supply model, rules and events on the field). | `TimePanelPresentationProps<TimePickerProps>` | - |
| `pickerProps` | Presentation props forwarded to the inner `Picker` wheels. | `TimeWheelPresentationProps<PickerProps>` | - |
| `beforeCommit` | Commit guard receiving `({ value, previousValue }, done, { signal })` before an explicit editor save. | `CommitGuard<TimeModelValue>` | - |
| `clearable` | Enables the clear button. | `boolean` | `false` |
| `emptyValue` | Value or factory written when cleared. | `TimeModelValue \| (() => TimeModelValue)` | `undefined` |
| `emptyValues` | Incoming values treated as empty. | `readonly unknown[]` | `[null, undefined, '']` |
| `disabled` | Disables field edits and opening the editor. | `boolean` | `undefined` |
| `readOnly` | Makes the field read-only. | `boolean` | `undefined` |
| `readPretty` | Renders formatted read-pretty text. | `boolean` | `undefined` |
| `emptyText` | Empty placeholder text in `readPretty` mode. | `string` | `'-'` |
| `placeholder` | Field placeholder text when empty. | `string` | - |
| `size` | Size scale applied to both the direct field and delayed editor trigger. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Direct field decorator variant. | `'outline' \| 'filled' \| 'standard'` | `'outline'` |
| `hint` | Enables floating hint presentation on the direct field. | `boolean` | `false` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | Shows loading feedback while keeping the editor trigger available. | `boolean` | `false` |
| `loadingMode` | Loading indicator style. | `'default' \| 'line'` | `'default'` |

### Time Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `prefix` | `ReactNode` | Leading field content. |
| `suffix` | `ReactNode` | Trailing field content. |
| `renderSelected` | `() => ReactNode` | Customizes the selected value display inside the field. |
| `renderSuffixIcon` | `(scope: TimeSuffixIconSlotProps) => ReactNode` | Customizes the trailing time trigger icon. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Customizes the clear button icon. |
| `renderRead` | `(scope: { value: TimeModelValue; text: string }) => ReactNode` | Customizes formatted `readPretty` content. |
| `renderExtra` | `() => ReactNode` | Customizes supplementary footer content inside the time panel. |
| `renderActions` | `(actions: TimePickerActions) => ReactNode` | Customizes panel action controls; use `actions.canConfirm` to disable confirmation when invalid. |

### Time Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: TimeModelValue) => void` | Fired when the committed time value updates. |
| `onChange` | `(value: TimeModelValue, date: Date \| undefined) => void` | Fired when the committed time value changes. |
| `onSelect` | `(value: string, date: Date) => void` | Fired on draft wheel selection changes. |
| `onConfirm` | `(value: string, date: Date) => void` | Fired when a valid time selection is confirmed. |
| `onClear` | `() => void` | Fired when the clear operation runs. |
| `onOpenChange` | `(open: boolean) => void` | Reports an editor open or close request. |

### Time Methods

`ref` exposes `TimeInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the direct input or delayed trigger (for range fields, `0` targets start and `1` targets end). |
| `blur` | `() => void` | Blurs the field and closes the direct dropdown panel. |

### TimePicker Props

Passing `value={undefined}` keeps standalone `TimePicker` (`Time.Picker`) in controlled mode with an empty model. Its `ref` (typed as `TimePickerInstance`) points to the root `HTMLDivElement`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled time value. | `TimeValue` | - |
| `defaultValue` | Initial time value in uncontrolled mode. | `TimeValue` | - |
| `disableConfirm` | Commits valid selections immediately when `true`; set `false` for explicit confirmation. | `boolean` | `false` |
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

### TimePicker Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | Custom extra content rendered in the panel. |
| `renderActions` | `(actions: TimePickerActions) => ReactNode` | Custom action footer renderer receiving `{ value, canConfirm, nowDisabled, selectNow, confirm }`. |

### TimePicker Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string) => void` | Fired when a committed model update occurs. |
| `onSelect` | `(value: string, date: Date) => void` | Fired on draft wheel selection. |
| `onChange` | `(value: string, date: Date) => void` | Fired when the committed value changes. |
| `onConfirm` | `(value: string, date: Date) => void` | Fired on valid confirmation. |

## Types

```ts
import {
  Time,
  TimePicker,
  type TimeActionsSlotProps,
  type TimeDisabledRules,
  type TimeEmits,
  type TimeExpose,
  type TimeInstance,
  type TimeModelValue,
  type TimePanelPresentationProps,
  type TimePickerActions,
  type TimePickerEmits,
  type TimePickerField,
  type TimePickerInstance,
  type TimePickerProps,
  type TimePickerSlots,
  type TimePopupPresentationProps,
  type TimeProps,
  type TimeReadSlotProps,
  type TimeSlots,
  type TimeStep,
  type TimeSuffixIconSlotProps,
  type TimeValue,
  type TimeWheelPresentationProps,
} from '@maple-design/ui-react'
```

```ts
export type TimeModelValue = TimeValue | null | undefined
export type TimePickerInstance = HTMLDivElement
export type TimeReadSlotProps = Parameters<NonNullable<TimeProps["renderRead"]>>[0]
export type TimeActionsSlotProps = Parameters<NonNullable<TimeProps["renderActions"]>>[0]
```

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-time-panel-actions-padding` | `8px` | `padding` |
| `--mp-time-panel-background-color` | `var(--mp-sys-color-surface-overlay)` | `background` |
| `--mp-time-panel-border` | `var(--mp-sys-color-border-default)` | `border`, `border-top` |
| `--mp-time-panel-border-radius` | `8px` | `border-radius` |
| `--mp-time-picker-actions-padding` | `0 8px 12px 8px` | `padding` |
| `--mp-time-picker-body-background-color` | `#fff` | `background` |
| `--mp-time-picker-border-radius` | `4px` | `border-radius` |
| `--mp-time-picker-column-label-height` | `var(--mp-internal-temporal-panel-column-label-height)` | `height` |
| `--mp-time-picker-font-size` | `var(--mp-font-size-md)` | `font-size` |
| `--mp-time-picker-min-width` | `290px` | `min-width` |
| `--mp-time-popover-gap` | `32px` | `max-height`, `max-width` |
| `--mp-time-popover-max-height` | `calc(100dvh - var(--mp-time-popover-gap))` | `max-height` |
| `--mp-time-popover-width` | `320px` | `width` |
| `--mp-time-title-font-size` | `var(--mp-picker-title-font-size, 16px)` | `font-size` |
| `--mp-time-title-text-color` | `var(--mp-picker-title-text-color, #555)` | `color` |
| `--mp-time-toolbar-height` | `var(--mp-picker-toolbar-height, 44px)` | `height` |
| `--mp-time-toolbar-padding` | `var(--mp-picker-toolbar-padding, 0 4px)` | `padding` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-time-panel-actions-padding: 8px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
