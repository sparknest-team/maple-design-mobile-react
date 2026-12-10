## Basic examples

### Basic Usage

Tapping either input opens the paired wheels. Editing only changes the draft until Confirm. Moving focus between inputs does not blur the whole field.

<demo src="../example/demos/TimeRangeExample.en-US.tsx"></demo>

### Range grouping

Choose an endpoint to edit with `endpoint`. With `part`, edit both times side by side.

<demo src="../example/demos/RangeGrouping.en-US.tsx"></demo>

## Appearance and presentation

### Field appearance and nested options

Toggle the floating hint, error state, and border to see how they affect the time-range field.

<demo src="../example/demos/FieldAppearance.en-US.tsx"></demo>

### Range formats and 12-hour clocks

Compare minute, second and 12-hour range displays and edit both endpoints. Next-day rules and model formats remain separate.

<demo src="../example/demos/RangeClockFormats.en-US.tsx"></demo>

### Visible wheel fields

Both endpoints use the same `timeFields`. Showing only hours and minutes preserves existing seconds. To save minute-only strings, set `format="HH:mm"`.

<demo src="../example/demos/VisibleRangeWheels.en-US.tsx"></demo>

### Custom separator

<demo src="../example/demos/Separator.en-US.tsx"></demo>

### Next-day marker

When the end time is earlier than the start, `showNextDay` treats the end as the next day and shows a next-day marker.

<demo src="../example/demos/OvernightRange.en-US.tsx"></demo>

## Value model and selection rules

### Model types and literals

<demo src="../example/demos/TimeRangeModelFormats.en-US.tsx"></demo>

### Hour/minute/second steps

Compare 15-minute and 10-second intervals. Switching to a 12-hour wheel adds AM/PM while the confirmed values retain their 24-hour format.

<demo src="../example/demos/RangeWheelSteps.en-US.tsx"></demo>

### Time bounds

<demo src="../example/demos/TimeBounds.en-US.tsx"></demo>

### Wheel constraints

<demo src="../example/demos/DependentRangeChoices.en-US.tsx"></demo>

## Content and presentation

### With FormItem

<demo src="../example/demos/WithFormItem.en-US.tsx"></demo>

## Input and state control

### Interaction state comparison

Toggle disabled, read-only and error states, then interact with the same instance.

<demo src="../example/demos/InteractionStates.en-US.tsx"></demo>

### Text entry

<demo src="../example/demos/TimeRangeTextEntry.en-US.tsx"></demo>

### Default and controlled values

<demo src="../example/demos/TimeRangeDefaultState.en-US.tsx"></demo>

### Selection and commit

<demo src="../example/demos/SelectionEvents.en-US.tsx"></demo>

### Copying and editing

<demo src="../example/demos/OpenTriggerTarget.en-US.tsx"></demo>

## TimeRangePicker {#time-range-picker}

### Basic usage

<demo src="../example/demos/PickerBasic.en-US.tsx"></demo>

### Panel confirmation and disabled options

<demo src="../example/demos/TimeRangePanelDemo.en-US.tsx"></demo>

### Column wheels with seconds

<demo src="../example/demos/TimeRangeSeconds.en-US.tsx"></demo>

### Readonly

<demo src="../example/demos/PickerReadonly.en-US.tsx"></demo>

### Next-day marker

<demo src="../example/demos/PickerNextDay.en-US.tsx"></demo>

### Actions

<demo src="../example/demos/PickerActions.en-US.tsx"></demo>

## Additional examples

### Rejected controlled close

<demo src="../example/demos/RejectedClose.en-US.tsx"></demo>

### Automatically labelled time range

<demo src="../example/demos/TimeRangeForm.en-US.tsx"></demo>

### Focus a start or end time

<demo src="../example/demos/TimeRangeEndpointFocus.en-US.tsx"></demo>

### Form and custom separator

<demo src="../example/demos/DeliveryWindowForm.en-US.tsx"></demo>

### Overnight service window

<demo src="../example/demos/TimeRangeDemo.en-US.tsx"></demo>

### Panel options overview

<demo src="../example/demos/TimeRangePickerOptions.en-US.tsx"></demo>
