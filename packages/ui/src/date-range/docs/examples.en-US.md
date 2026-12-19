## Basic examples

### Date range

<demo src="../example/demos/DateRangeBasicUsage.en-US.tsx"></demo>

### Date time range

<demo src="../example/demos/DateRangeDateTimeField.en-US.tsx"></demo>

### Formatted value

`format` controls what the field displays. `valueFormat` controls the saved strings. The month/day wheels omit the year while preserving it in a `YYYY-MM-DD` model. Use `MM-DD` as a model only for ranges within the current year. Keep `YYYY-MM-DD` when the range crosses years or needs a February 29 in a specific year.

<demo src="../example/demos/DateRangeStringModels.en-US.tsx"></demo>

### Month range

<demo src="../example/demos/DateRangeMonth.en-US.tsx"></demo>

### Year range

<demo src="../example/demos/DateRangeYear.en-US.tsx"></demo>

### Quarter range

<demo src="../example/demos/QuarterRange.en-US.tsx"></demo>

### Week range

<demo src="../example/demos/DateRangeWeek.en-US.tsx"></demo>

## Range grouping and rules

### Date-time grouping

<demo src="../example/demos/DateRangeExample.en-US.tsx"></demo>

### Range grouping

<demo src="../example/demos/DateRangeGrouping.en-US.tsx"></demo>

### Date range limits

<demo src="../example/demos/DateRangeLimits.en-US.tsx"></demo>

## Appearance and date display

### Appearance combinations

<demo src="../example/demos/DateRangeAppearanceComparison.en-US.tsx"></demo>

### Custom date range separator

<demo src="../example/demos/DateRangeSeparator.en-US.tsx"></demo>

### Type overview

<demo src="../example/demos/DateRangeTypes.en-US.tsx"></demo>

## Value models and input

### Text entry and panel selection

<demo src="../example/demos/DateRangeTextEntry.en-US.tsx"></demo>

## Content and presentation

### Cross-month, DST and endpoint locks

<demo src="../example/demos/DateRangeZonedField.en-US.tsx"></demo>

### Calendar mode

<demo src="../example/demos/DateRangeCalendarMode.en-US.tsx"></demo>

### With FormItem

<demo src="../example/demos/DateRangeWithFormItem.en-US.tsx"></demo>

## Interaction and field configuration

### Interaction state comparison

<demo src="../example/demos/DateRangeInteractionStates.en-US.tsx"></demo>

### Rejected controlled close

<demo src="../example/demos/RejectedClose.en-US.tsx"></demo>

### Shortcuts and controlled calendar viewport

<demo src="../example/demos/DateRangeFieldTools.en-US.tsx"></demo>

### Field and embedded panel

<demo src="../example/demos/DateRangeEntryBoundary.en-US.tsx"></demo>

### Controlled popup placement

<demo src="../example/demos/PopupPlacement.en-US.tsx"></demo>

### Panel trigger

<demo src="../example/demos/OpenTriggerTarget.en-US.tsx"></demo>

### Clear a date range

<demo src="../example/demos/DateRangeReferenceClear.en-US.tsx"></demo>

## DateRangePicker {#date-range-picker}

### Standalone panel

<demo src="../example/demos/DateRangePickerBasic.en-US.tsx"></demo>

### Endpoint locks

<demo src="../example/demos/DateRangePickerEndpointLock.en-US.tsx"></demo>

### Responsive date panels

<demo src="../../date/example/demos/ResponsiveDatePanels.en-US.tsx"></demo>

### Readonly

<demo src="../example/demos/DateRangePickerReadOnly.en-US.tsx"></demo>

### Calendar mode

<demo src="../example/demos/DateRangePickerCalendar.en-US.tsx"></demo>

### Date time range

<demo src="../example/demos/DateRangePickerDateTime.en-US.tsx"></demo>

### Year / month range

<demo src="../example/demos/DateRangePickerType.en-US.tsx"></demo>

## More examples

### Custom selected dates

<demo src="../example/demos/DateRangeSelectedSummary.en-US.tsx"></demo>

### Custom open and clear buttons

<demo src="../example/demos/DateRangeFieldIcons.en-US.tsx"></demo>

### Lock the range endpoints

<demo src="../example/demos/DateRangeEndpointLocks.en-US.tsx"></demo>

### Open the start or end date

<demo src="../example/demos/DateRangeEndpointEntry.en-US.tsx"></demo>

### Date text entry

<demo src="../../date/example/demos/DateTextEntry.en-US.tsx"></demo>

### Date-time range panel

<demo src="../example/demos/DateRangePickerExample.en-US.tsx"></demo>

### Panel options

<demo src="../example/demos/DateRangePickerOptions.en-US.tsx"></demo>

### Current date and range selection

<demo src="../../date/example/demos/DateCurrentRange.en-US.tsx"></demo>

### Half-hour quick times

<demo src="../example/demos/QuickTimeChoices.en-US.tsx"></demo>

### Shortcuts for date and range panels

<demo src="../../date/example/demos/DatePanelTools.en-US.tsx"></demo>

### Range order and shortcuts

Choose the end date and try a day before the start. Popup editing shows the error above its footer. Direct editing and the standalone panel show it next to the date and time switch. Choose a valid date or apply the preset, then confirm to save.

<demo src="../example/demos/DateRangeOrderReview.en-US.tsx"></demo>

### Date ranges across daylight-saving changes

<demo src="../example/demos/DateRangeTimeZones.en-US.tsx"></demo>

### Edit the second occurrence of a repeated hour

Select the start date again to keep its exact timestamp. When editing the time, the minimum excludes the first occurrence of 01:30.

<demo src="../example/demos/DateRangeRepeatedHour.en-US.tsx"></demo>
