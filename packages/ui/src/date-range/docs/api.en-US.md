## API

Import `DateRange`, `DateRangePicker`, and their types (`DateRangeProps`, `DateRangePickerProps`, `DateRangeInstance`) from `@maple-design/ui-react/date-range`. Import `@maple-design/ui-react/date-range/style` for component styles.

Supplying the `value` prop on the field opts into controlled mode even when its value is `undefined`; omit `value` and set `defaultValue` for uncontrolled usage.

When `rangeGrouping="endpoint"` is combined with `showTime`, an empty endpoint displays "Select start" or "Select end" and reveals the active endpoint's time button once a date is chosen. In `part` mode with `showTime`, the calendar footer displays both start and end times (or "SELECT TIME" when none is set), while the time view footer displays the selected dates and returns to the calendar with the draft preserved. In popup mode, an end instant earlier than the start displays an error above the footer until corrected.

Editing one endpoint preserves the other unmodified `Date` or timestamp endpoint down to its exact millisecond and repeated-hour DST offset (both in the system time zone and an explicit `timeZone`). Picking another time within the same repeated hour preserves that endpoint's offset, and clicking an endpoint's current date again retains its original instant and milliseconds. Changing only the date keeps existing hours, minutes, seconds, and milliseconds; if a DST spring-forward gap skips that wall time on the new date, the draft remains unchanged.

### DateRange Props

Disabling an ancestor native `fieldset` closes the popup editor and removes both endpoints from sequential `Tab` navigation; in direct mode it also closes the calendar and discards active calendar or typed drafts (controls inside the first `legend` follow the native HTML exception).

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled date range tuple. | `DateSelection` | - |
| `defaultValue` | Initial uncontrolled date range tuple. | `DateSelection` | - |
| `rangeGrouping` | Organizes range editing by logical part (dates vs. times, `"part"`) or by start/end endpoint (`"endpoint"`). | `"part" \| "endpoint"` | `"part"` |
| `exchangeTime` | Whether auto-swapped reversed endpoints also swap their time components. | `boolean` | - |
| `type` | Range selection granularity. | `"date" \| "year" \| "quarter" \| "month" \| "week"` | `"date"` |
| `showTime` | Enables time-of-day selection. | `boolean` | `false` |
| `format` | Display and typed-input format pattern or formatter. | `string \| ((date: Date) => string)` | - |
| `valueFormat` | Output serialization pattern for emitted model values. | `string` | - |
| `timeZone` | IANA time zone identifier. | `string` | - |
| `min` | Minimum selectable date/time bound. | `string \| number \| Date` | - |
| `max` | Maximum selectable date/time bound. | `string \| number \| Date` | - |
| `disabledDate` | Predicate disabling specific dates for the active endpoint. | `(date: Date, endpoint?: 0 \| 1) => boolean` | - |
| `disabledTime` | Callback disabling specific times for the active endpoint. | `(date: Date, endpoint?: 0 \| 1) => DisabledTimeConfig` | - |
| `editMode` | Editing mode (`"direct"` inline inputs + anchored popup or `"popup"` modal editor). | `"direct" \| "popup"` | `"popup"` |
| `interactiveMode` | Range panel interaction mode (`"scroll"` scrolling months, `"page"` paged months, `"line"` single week, or `"picker"` wheels). | `DateInteractiveMode` | `"scroll"` |
| `useVirtualScroll` | Virtualizes scrolling months when `interactiveMode="scroll"`. | `boolean` | `true` |
| `open` | Controlled visibility of the hosted editor/popup. | `boolean` | - |
| `defaultOpen` | Initial visibility in uncontrolled mode. | `boolean` | `false` |
| `openTriggerTarget` | Opens the picker from the field body or only the trailing icon. | `"field" \| "icon"` | `"field"` |
| `inputEditable` | Allows direct text typing when `editMode="direct"`. | `boolean` | `true` |
| `popupContainer` | Portal mount container (top-level takes precedence, including `false` for inline mounting; on short viewports direct popups scroll the panel body while keeping actions visible). | `string \| HTMLElement \| false` | - |
| `popupProps` | Appearance and positioning options for the direct popup. | `DateRangePopupOptions` | - |
| `dateRangePickerProps` | Appearance, wheel, shortcut, and viewport options forwarded to the hosted range panel. | `DateRangePickerOptions` | - |
| `datePickerProps` | Calendar appearance overrides for the hosted panel. | `DateRangeCalendarOptions` | - |
| `beforeCommit` | Guard for explicit editor saves receiving `{ value, previousValue }`, `done`, and `{ signal, event }`. | `CommitGuard<DateSelection>` | - |
| `clearable` | Enables the clear control. | `boolean` | `true` |
| `emptyValue` | Value written when clearing; direct clearing is cancelled if an empty-value factory synchronously replaces the controlled value, locks an endpoint, or unmounts the field. | `DateEmptyValue` | - |
| `emptyValues` | Values treated as empty. | `readonly unknown[]` | - |
| `disabled` | Disables the entire field or individual `[start, end]` endpoints. | `boolean \| boolean[]` | - |
| `readOnly` | Makes the field read-only. | `boolean` | - |
| `readPretty` | Switches to formatted read-pretty display. | `boolean` | - |
| `emptyText` | Fallback text displayed in `readPretty` mode when empty. | `string` | - |
| `placeholder` | Shared placeholder or `[startPlaceholder, endPlaceholder]` tuple. | `string \| readonly string[]` | - |
| `separator` | Text separator between start and end values. | `string` | `" ~ "` |
| `size` | Size applied to the field and deferred popup trigger. | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `variant` | Visual variant of the direct field. | `"filled" \| "outline" \| "standard"` | `"standard"` |
| `hint` | Enables floating hint styling on the direct field. | `boolean` | `false` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | Displays loading feedback while keeping the editor trigger interactive. | `boolean` | `false` |
| `loadingMode` | Loading indicator style. | `"default" \| "line"` | `"default"` |

### DateRange Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderSeparator` | `() => ReactNode` | Custom separator renderer between start and end inputs, taking precedence over `separator`. |
| `renderSelected` | `() => ReactNode` | Custom renderer for the selected range summary inside the field. |
| `renderSuffixIcon` | `(scope: { focus: boolean; popupOpen: boolean }) => ReactNode` | Custom trailing trigger icon renderer. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear button renderer; forward `scope.buttonProps`. |
| `renderRead` | `(scope: { value: DateSelection; text: string }) => ReactNode` | Custom renderer for `readPretty` presentation. |
| `prefix` | `ReactNode` | Leading adornment on the direct field. |
| `suffix` | `ReactNode` | Trailing adornment on the direct field. |

### DateRange Events

Cancelling the editor or disabling an ancestor native `fieldset` discards trailing queued date-selection, shortcut, calendar-navigation, endpoint-switch, and date/time view-switch events. When committing typed input, synchronously replacing the controlled value or unmounting the field inside `onSelect` cancels that pending commit.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | Fired when the committed range model updates. |
| `onChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired when the committed range value changes. |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired on draft range selection updates. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the editor requests to open or close. |
| `onClear` | `() => void` | Fired when the range field is cleared. |

### DateRange Methods

Access `DateRangeInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the range endpoint (`0` for start, `1` for end). |
| `blur` | `() => void` | Removes focus from the active endpoint. |

### DateRangePicker Props

With `"part"` grouping, successive week or quarter clicks populate the start and end of the same draft even when React batches both clicks into a single update. Half-hour quick choices validate each candidate instant against millisecond bounds for the active endpoint. Month pages, scrolling months, and the week line support arrow-key focus movement skipping disabled dates, plus `Home` and `End` within the current row without altering selection.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled date range tuple. | `DateSelection` | - |
| `defaultValue` | Initial uncontrolled date range tuple. | `DateSelection` | - |
| `rangeGrouping` | Range editing flow grouping. | `"part" \| "endpoint"` | `"part"` |
| `exchangeTime` | Whether swapped endpoints exchange time values as well. | `boolean` | - |
| `disableConfirm` | Commits valid completed ranges immediately when `true`; pass `false` for explicit confirmation (if `onSelect` synchronously replaces the controlled value or enables confirmation, the original proposal does not auto-commit). | `boolean` | `true` |
| `type` | Selection granularity. | `"date" \| "year" \| "quarter" \| "month" \| "week"` | `"date"` |
| `showTime` | Enables time-of-day selection. | `boolean` | `false` |
| `format` | Display format string or formatter. | `string \| ((date: Date) => string)` | - |
| `valueFormat` | Output serialization format string. | `string` | - |
| `timeZone` | IANA time zone identifier. | `string` | - |
| `interactiveMode` | Standalone range panel interaction mode (`"scroll"` scrolling months, `"page"` paged months, `"line"` single week, or `"picker"` wheels). | `DateInteractiveMode` | `"scroll"` |
| `useVirtualScroll` | Virtualizes scrolling months when `interactiveMode="scroll"`. | `boolean` | `true` |
| `dateFields` | Visible date wheel columns. | `readonly DatePickerField[]` | - |
| `timeFields` | Visible time wheel columns. | `readonly TimePickerField[]` | - |
| `pickerProps` | Options forwarded to the underlying wheel `Picker`. | `Partial<PickerProps>` | - |
| `min` | Minimum selectable bound (down to milliseconds). | `string \| number \| Date` | - |
| `max` | Maximum selectable bound (down to milliseconds). | `string \| number \| Date` | - |
| `disabledDate` | Predicate disabling specific dates. | `(date: Date, endpoint?: 0 \| 1) => boolean` | - |
| `disabledTime` | Callback disabling specific times. | `(date: Date, endpoint?: 0 \| 1) => DisabledTimeConfig` | - |
| `pickerValue` | Controlled visible calendar viewport page. | `DateSelection` | - |
| `defaultPickerValue` | Initial uncontrolled calendar viewport page. | `DateSelection` | - |
| `shortcuts` | Range shortcuts; function values re-evaluate on click, invalid results preserve the current preview and draft, and valid choices wait for confirmation when required. Built-in "Today" and "This week" start at midnight in `timeZone`, with "This week" honoring `dayStartOfWeek`. | `readonly DateShortcut[]` | `[]` |
| `previewShortcut` | Previews shortcut ranges on hover/focus. | `boolean` | `true` |
| `dayStartOfWeek` | First weekday (`0` for Sunday). | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0` |
| `showCurrent` | Highlights the current day marker. | `boolean` | `true` |
| `disabled` | Disables the panel or individual endpoints. | `boolean \| boolean[]` | - |
| `readonly` | Makes the panel read-only. | `boolean` | `false` |

### DateRangePicker Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderExtra` | `() => ReactNode` | Custom extra content rendered above the footer actions. |
| `renderActions` | `(scope: DateActionScope) => ReactNode` | Custom footer action bar renderer. |

### DateRangePicker Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: DateSelection) => void` | Fired when the committed range model updates. |
| `onChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired when the committed range value changes. |
| `onSelect` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired on draft range updates. |
| `onConfirm` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired when a valid range is confirmed. |
| `onPickerValueUpdate` | `(value: DateSelection) => void` | Fired first during viewport navigation with the proposed viewport date. |
| `onPickerValueChange` | `(value: DateSelection, dates: DateEventPayload["dates"], texts: DateEventPayload["texts"]) => void` | Fired on viewport navigation with parsed dates and display text. |
| `onSelectShortcut` | `(shortcut: DateShortcut) => void` | Fired when a valid shortcut is selected. |

### DateRangePicker Methods

`ref` forwards to the root native `HTMLDivElement` of `DateRangePicker`.

## Types

```ts
import {
  DateRangePicker,
  DateRange,
  type DateDisabledTime,
  type DateInteractiveMode,
  type DatePickerField,
  type DateRangeCalendarOptions,
  type DateRangeEditMode,
  type DateRangeEmits,
  type DateRangeInstance,
  type DateRangePickerEmits,
  type DateRangePickerInstance,
  type DateRangePickerOptions,
  type DateRangePickerProps,
  type DateRangePickerType,
  type DateRangePopupOptions,
  type DateRangeProps,
  type DateRangeType,
  type DateRules,
  type DateSide,
  type DateSuffixIconScope,
  type DateValue,
  type DateValueOptions,
  type DateWheelOptions,
} from '@maple-design/ui-react'
```

```ts
export type DateRangeType = NonNullable<DateRangeProps["type"]>
export type DateRangePickerType = NonNullable<DateRangePickerProps["type"]>
export type DateInteractiveMode = "scroll" | "page" | "line" | "picker"
export type DateRangeEditMode = NonNullable<DateRangeProps["editMode"]>
export type DateRangePickerInstance = HTMLDivElement
```

## CSS Variables

This page lists the variables specific to the range field and panel. For shared calendar styles, see [Date CSS variables](/en-US/components/date/#css-variables).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-date-range-picker-background-color` | `var(--mp-sys-color-surface-overlay)` | `background`, `background-color`, `background-image` |
| `--mp-date-range-picker-border-radius` | `var(--mp-date-picker-border-radius, 4px)` | `border-radius` |
| `--mp-date-range-picker-column-label-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-date-range-picker-column-label-font-size` | `var(--mp-internal-temporal-panel-column-label-font-size)` | `font-size` |
| `--mp-date-range-picker-column-label-height` | `var(--mp-internal-temporal-panel-column-label-height)` | `height` |
| `--mp-date-range-picker-quick-time-width` | `calc(var(--mp-internal-temporal-panel-quick-time-width) - 20px)` | `flex`, `width` |
| `--mp-date-range-picker-summary-background-color-active` | `var(--mp-sys-color-state-selected)` | `background` |
| `--mp-date-range-picker-summary-background-color` | `var(--mp-internal-temporal-panel-summary-background-color)` | `background` |
| `--mp-date-range-picker-summary-touch-height` | `var(--mp-internal-temporal-panel-touch-height)` | `min-height` |
| `--mp-date-range-picker-value-color-active` | `var(--mp-sys-color-content-brand)` | `background`, `color` |
| `--mp-date-range-picker-value-date-font-size` | `var(--mp-sys-font-size-md)` | `font-size` |
| `--mp-date-range-picker-values-font-weight` | `500` | `font-weight` |
| `--mp-date-range-title-font-size` | `var(--mp-picker-title-font-size, 16px)` | `font-size` |
| `--mp-date-range-title-text-color` | `var(--mp-picker-title-text-color, #555)` | `color` |
| `--mp-date-range-toolbar-height` | `var(--mp-picker-toolbar-height, 44px)` | `height` |
| `--mp-date-range-toolbar-padding` | `var(--mp-picker-toolbar-padding, 0 4px)` | `padding` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-date-range-picker-background-color: var(--mp-sys-color-surface-overlay);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
