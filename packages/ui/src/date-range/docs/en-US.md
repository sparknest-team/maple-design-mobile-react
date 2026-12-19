# Date range picker

- [Date text entry](../../date/example/demos/DateTextEntry.en-US.tsx)
- [Current date and range selection](../../date/example/demos/DateCurrentRange.en-US.tsx)
- [Responsive date panels](../../date/example/demos/ResponsiveDatePanels.en-US.tsx)

[Half-hour quick times](../example/demos/QuickTimeChoices.en-US.tsx)

[Quarter range](../example/demos/QuarterRange.en-US.tsx)

[Date range limits](../example/demos/DateRangeLimits.en-US.tsx)

[Rejected controlled close](../example/demos/RejectedClose.en-US.tsx)

[Shortcuts and controlled calendar viewport](../example/demos/DateRangeFieldTools.en-US.tsx)

### Date-time grouping

In endpoint mode, select either date at the top to see its time. In date-and-time mode, the footer button shows both times. Select the time to open the time wheels, then select the date on the same button to return to the calendar.

[Date-time grouping](../example/demos/DateRangeExample.en-US.tsx)

With `rangeGrouping="endpoint"`, the underline marks the endpoint being edited. The accessible description identifies the start or end.

Use `onValueChange(value)` to update a controlled field or standalone picker. Use `onChange(value, dates, texts)` when you also need parsed dates and display text. When both callbacks are supplied, `onValueChange` runs first.

With endpoint grouping, a controlled value of `[null, null]` represents two empty dates. With confirmation enabled, choosing one endpoint leaves a draft. Choosing both and confirming calls `onChange`.

By default, `DateRangePicker` groups the controls by date and time (`rangeGrouping="part"`). The date view displays a calendar even with `presentation="picker"`. For an empty range, the first selection starts a draft. Choose both endpoints to enable confirmation.

Now is visible by default. It updates the start or end date you are editing and preserves the draft for the other endpoint. Press Confirm to apply the range. Set `showNowButton={false}` to hide Now.

In direct editing mode, set `openTriggerTarget="icon"` to open the panel by clicking the trigger icon. Keyboard users can still press Arrow Down in the input. The default `"field"` mode also lets users select and copy text. [Complete panel trigger example](../example/demos/OpenTriggerTarget.en-US.tsx)

[Controlled popup placement](../example/demos/PopupPlacement.en-US.tsx)

Use a nonempty list of distinct field names in the order the wheels should appear. For example, `timeFields={["minute", "hour"]}` places minutes first. When the model format includes seconds, editing these columns preserves the selected seconds. Set `dateFields` to order the year, month and day columns.

To edit the endpoints separately with wheels, set both `rangeGrouping="endpoint"` and `presentation="picker"`. With `showTime`, half-hour choices beside the date update the active endpoint. The detailed time view displays the columns specified in `timeFields`.

When editing endpoints separately in the calendar, only the active date is highlighted. Switching endpoints moves the highlight and keeps the draft intact.

With `rangeGrouping="endpoint"`, the two buttons above the editor show the start and end values. With `showTime` enabled, select the time in the footer to open the time editor. Select the active date or date range on the same button to return to the calendar. Switching endpoints while shortcuts are open returns to the previous editor. Choosing a shortcut returns to the date view and leaves the draft ready for confirmation.

An empty endpoint shows “Select start” or “Select end” on its own. With time enabled, the footer shows the active endpoint’s time, including seconds when the time columns include seconds. Changing the visible columns preserves the selected time.

[Delivery window and appointment example](../../date/example/demos/DatePickerDemo.en-US.tsx)

Use `DateRangeEmits` for field events such as clearing or opening, and `DateRangePickerEmits` for standalone panel events such as confirmation. The change callback receives the value, parsed dates, and formatted text.

In popup mode, calling `focus()` opens the editor and moves focus into the panel. Calling `blur()` releases focus and keeps the panel open with its draft available for further edits.

When a range has a value, either date can open its popup. Press Enter, Space, or Arrow Down to open it. Escape returns focus to the same endpoint. Endpoint grouping starts with the start date. Select the end date inside the panel to edit it. Read-only dates remain focusable, and disabled dates are skipped. Clear the range inside the popup and confirm to apply the change.

In endpoint grouping, set `--mp-date-range-picker-summary-touch-height` to adjust the minimum height of the start and end summary buttons. Use `--mp-date-range-picker-summary-active-background-color` for the active endpoint’s background.

When editing a date and time by endpoint, set `--mp-date-range-picker-quick-time-width` to size the half-hour column beside the calendar. Customize wheel headings with `--mp-date-range-picker-column-label-height`, `--mp-date-range-picker-column-label-font-size`, and `--mp-date-range-picker-column-label-color`.

For a custom action bar, use `.mp-date-range__toolbar` and `.mp-date-range__title`. Set `--mp-date-range-toolbar-height`, `--mp-date-range-toolbar-padding`, `--mp-date-range-title-text-color`, and `--mp-date-range-title-font-size` to size the bar and style its title.

## Custom separator

Use `separator` for the text separator, including in the read view. When both endpoints are shown, `renderSeparator` can supply custom field content. [Customize the date range separator](../example/demos/DateRangeSeparator.en-US.tsx)

## DateRangePicker

[Panel options and interaction example](../example/demos/DateRangePickerOptions.en-US.tsx)

[Shortcuts for date and range panels](../../date/example/demos/DatePanelTools.en-US.tsx)

[Standalone panel example](../example/demos/DateRangePickerExample.en-US.tsx)

A range shortcut must preserve each locked endpoint. In the panel options example, lock the start date and open Quick selection. Extending the end date remains available and Confirm applies the new range.

## Clear from the field

In popup mode, Clear opens an empty draft. Cancel preserves the original range. Confirm publishes the configured `emptyValue` after `beforeCommit` approves it.

[View the complete example](../example/demos/DateRangeReferenceClear.en-US.tsx)

[Compare sizes and variants](../example/demos/DateRangeAppearanceComparison.en-US.tsx)

[Endpoint locks and panel closure](../example/demos/DateRangeEndpointLocks.en-US.tsx)

## Customize field buttons

In direct edit mode, `renderSuffixIcon` receives `focus` and `popupOpen` and renders inside the native button. `renderClearIcon` provides `buttonProps` and `clear(event)`. [Customize the open and clear buttons](../example/demos/DateRangeFieldIcons.en-US.tsx) The popup reference also supports a custom clear button. Confirm the empty draft to save it.

## Customize selected content

`renderSelected` replaces the default input in direct edit mode. The instance’s `focus()` method focuses the named calendar button. Press Enter to open the panel. [Custom selected content](../example/demos/DateRangeSelectedSummary.en-US.tsx) Popup fields support custom selected content as well.

## Open a specific endpoint

The popup opens at the start or end date that triggered it. Call `focus(1)` to open the end date. If the end date is locked, the editable start date opens instead. [Complete example](../example/demos/DateRangeEndpointEntry.en-US.tsx)
