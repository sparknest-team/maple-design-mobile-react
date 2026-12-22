## Basic examples

### Basic Usage

<demo src="../example/demos/TimeExample.en-US.tsx"></demo>

## Appearance and presentation

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

### Form control size comparison

<demo src="../../field-decorator/example/demos/ControlSizes.en-US.tsx"></demo>

### Field appearance and nested options

Toggle the floating hint and error state to see how they affect the time field.

<demo src="../example/demos/FieldAppearance.en-US.tsx"></demo>

### Time formats and 12-hour clocks

Compare minute, second, and 12-hour displays. Distinguish midnight (12 AM) from noon (12 PM).

<demo src="../example/demos/FormatComparison.en-US.tsx"></demo>

### Visible wheel fields

Change the column order or show only seconds. With `format="HH:mm:ss"`, editing a visible unit preserves the hidden units.

<demo src="../example/demos/WheelVisibleFields.en-US.tsx"></demo>

### AM / PM

<demo src="../example/demos/AmPmFormats.en-US.tsx"></demo>

## Value model and selection rules

### Model types and literals

Date objects and millisecond timestamps are shown in local time. Edit a value and press Enter to see the formatted string in the model.

<demo src="../example/demos/TimeModelFormats.en-US.tsx"></demo>

### Hour/minute/second steps

<demo src="../example/demos/DynamicTimeSteps.en-US.tsx"></demo>

### Time bounds

<demo src="../example/demos/TimeBounds.en-US.tsx"></demo>

### Wheel constraints

<demo src="../example/demos/WheelLimits.en-US.tsx"></demo>

## Input and state control

### Interaction state comparison

Toggle disabled, read-only, and error states, then interact with the same instance.

<demo src="../example/demos/InteractionStates.en-US.tsx"></demo>

### Text entry

<demo src="../example/demos/TimeTextEntry.en-US.tsx"></demo>

### Default and controlled values

<demo src="../example/demos/TimeFieldDefaultState.en-US.tsx"></demo>

### Selection and commit

<demo src="../example/demos/SelectionEvents.en-US.tsx"></demo>

### Multiple independent fields

Open the fields in turn and press Escape to discard an unconfirmed draft. Each field keeps its own saved value. Press Enter in the note field to leave all time panels closed.

<demo src="../example/demos/IndependentTimeFields.en-US.tsx"></demo>

### With FormItem

<demo src="../example/demos/WithFormItem.en-US.tsx"></demo>

### Copying and editing

<demo src="../example/demos/OpenTriggerTarget.en-US.tsx"></demo>

## TimePicker {#time-picker}

### Basic Usage

<demo src="../example/demos/PickerBasic.en-US.tsx"></demo>

### Panel confirmation and disabled options

<demo src="../example/demos/TimePanelDemo.en-US.tsx"></demo>

### Readonly

<demo src="../example/demos/PickerReadonly.en-US.tsx"></demo>

### 24hr Format

Use `format="HH:mm"` for hour and minute precision.

<demo src="../example/demos/PickerHour24.en-US.tsx"></demo>

### Show Seconds

Use `format="HH:mm:ss"` to include seconds.

<demo src="../example/demos/PickerSeconds.en-US.tsx"></demo>

### Time Limit

Use inclusive `min`/`max` bounds together with the three disabled callbacks.

<demo src="../example/demos/PickerLimit.en-US.tsx"></demo>

### Actions Slots

<demo src="../example/demos/PickerActions.en-US.tsx"></demo>
