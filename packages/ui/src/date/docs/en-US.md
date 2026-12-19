# Date picker

- [Date text entry](../example/demos/DateTextEntry.en-US.tsx)
- [Current date and range selection](../example/demos/DateCurrentRange.en-US.tsx)
- [Responsive date panels](../example/demos/ResponsiveDatePanels.en-US.tsx)

Use `valueFormat="timestamp"` for millisecond values or `valueFormat="Date"` for date objects. Use `emptyValues` to recognize your empty sentinel. [Date model formats](../example/demos/DateModelFormats.en-US.tsx)

Month names in the field follow the display language. Model values keep their configured format, with English month names when `valueFormat` includes them. [Display language and date models](../example/demos/DateLocaleIsolation.en-US.tsx)

[Date selection limits](../example/demos/DateSelectionLimits.en-US.tsx)

[Rejected controlled close](../example/demos/RejectedClose.en-US.tsx)

[Shortcuts and controlled calendar viewport](../example/demos/DateFieldTools.en-US.tsx)

[Field example](../example/demos/DateExample.en-US.tsx)

Use `onValueChange(value)` to update a controlled field or standalone picker. Use `onChange(value, dates, texts)` when you also need parsed dates and display text. When both callbacks are supplied, `onValueChange` runs first.

The single-date `DatePicker` supports both a calendar and a wheel. With `showTime`, half-hour choices appear beside the date. Set `timeFields={["hour", "minute"]}` to edit hours and minutes individually. With `disableConfirm={false}`, a selection updates the draft and confirmation triggers `onChange`.

In a single-date panel, Now stages the current date. Even when ordinary selections commit immediately, you must press Confirm to trigger `onChange` after choosing Now. Multiple selection hides Now. In single selection, set `showNowButton={false}` to hide it.

In direct editing mode, set `openTriggerTarget="icon"` to open the panel by clicking the trigger icon. Keyboard users can still press Arrow Down in the input. The default `"field"` mode also lets users select and copy text. [Complete panel trigger example](../example/demos/OpenTriggerTarget.en-US.tsx)

[Controlled popup placement](../example/demos/PopupPlacement.en-US.tsx)

Use a nonempty list of distinct field names in the order the wheels should appear. For example, `timeFields={["minute", "hour"]}` places minutes first. When the model format includes seconds, editing these columns preserves the selected seconds. Set `dateFields` to order the year, month and day columns.

The footer shows the current draft. Its button switches between date and time editing without confirming the value. When the time fields omit seconds, the footer displays hours and minutes.

With `<DatePicker range presentation="picker" />`, select the start and end dates on the calendar. An empty range requires both selections before confirmation. To edit each endpoint with a wheel, use `DateRangePicker` with `rangeGrouping="endpoint"` and `presentation="picker"`.

In the default grouping for week and quarter ranges, choosing the first period starts a new draft. The second position in the `onSelect` value stays `undefined` until you pick the other endpoint. With `disableConfirm={false}`, confirm the completed range to publish it.

[Delivery dates and pickup time example](../example/demos/DatePickerDemo.en-US.tsx)

Use `DateEmits` for field events such as clearing or opening, and `DatePickerEmits` for standalone panel events such as confirmation. The change callback receives the value, parsed dates, and formatted text.

In popup mode, calling `focus()` opens the editor and moves focus into the panel. Calling `blur()` releases focus and keeps the panel open with its draft available for further edits.

Use `--mp-date-picker-title-height` and `--mp-date-picker-title-padding` to adjust the calendar summary header’s minimum height and padding. Range summaries use `--mp-date-picker-title-date-range-font-size`. Single and multiple selections use `--mp-date-picker-title-date-font-size`.

Use `--mp-date-picker-popover-max-height` to limit a floating calendar’s height. The calendar content scrolls while its footer actions remain available. Set `--mp-date-picker-panel-preferred-width` to size a standalone date panel.

When choosing a range in the paged calendar, select the first day, month, or year and move the mouse over another cell to preview the interval. Leaving the grid clears the preview. Click the second endpoint to complete the selection. Customize the preview fill and endpoint outline with `--mp-date-picker-range-preview-background-color` and `--mp-date-picker-range-preview-outline`.

For a custom action bar, use `.mp-date__toolbar` and `.mp-date__title`. Set `--mp-date-toolbar-height`, `--mp-date-toolbar-padding`, `--mp-date-title-text-color`, and `--mp-date-title-font-size` to size the bar and style its title.

## DatePicker

In the paged calendar, use `--mp-day-picker-head-item-padding` for the weekday headings and `--mp-day-picker-content-item-padding` for day cells. For month and year grids, the item width sets the number of columns that fit, while the button max-width limits each clickable button. For example, set `--mp-month-picker-item-width: 25%` for four months per row.

Today is marked with a dot even when selected. Set `--mp-date-calendar-today-color` to change its color or `showCurrent={false}` to hide it.

When you control a scrolling calendar with `pickerValue`, update it in `onPickerValueChange` to accept a scroll to another month. Keeping the previous value returns the calendar to that month.

The paged calendar reads its month title and weekday abbreviations from the active LocaleProvider. Set `dayStartOfWeek={1}` to start the week on Monday. Changing the language updates these labels and preserves the displayed month and selection.

[Panel options and interaction example](../example/demos/DatePickerOptions.en-US.tsx)

[Shortcuts for date and range panels](../example/demos/DatePanelTools.en-US.tsx)

[Standalone panel example](../example/demos/DatePickerExample.en-US.tsx)

## Customize field buttons

In direct edit mode, `renderSuffixIcon` receives `focus` and `popupOpen` and renders inside the native button. `renderClearIcon` provides `buttonProps` and `clear(event)`. [Customize the open and clear buttons](../example/demos/DateFieldIcons.en-US.tsx)

## Customize selected content

`renderSelected` replaces the default input in direct edit mode. The instance’s `focus()` method focuses the named calendar button. Press Enter to open the panel. [Custom selected content](../example/demos/DateSelectedSummary.en-US.tsx)
