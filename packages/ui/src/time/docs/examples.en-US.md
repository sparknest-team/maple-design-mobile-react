If a parent keeps the popup open after confirmation, repeated confirmation without a new selection is deduplicated. A fresh time selection starts a new transaction and can be confirmed again.

While expanded, the native combobox uses `aria-controls` to identify its own named popup. Closing updates the state and removes the link. `aria-label` and `aria-describedby` reach the native input. Custom `renderSelected` or trigger content must preserve accessible names, keyboard operation and state associations.

In wheel mode, `min` and `max` are inclusive same-day bounds. A minute stays selectable when some of its seconds are available. Second constraints compare the complete clock value, not seconds from a different hour. Use `TimeRange` `showNextDay` for overnight ranges, rather than reversed `min`/`max`.

`Time` provides the form time field, and the standalone panel is available as `TimePicker` or through the static member `Time.Picker`.

## Basic examples

### Basic Usage

<demo src="../example/demos/TimeExample.en-US.tsx"></demo>

## Appearance and presentation

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

### Form control size comparison

Compare Input, Button, Select, date/time fields and other single-line controls at the same size. Field variants share the height scale; Button uses outline here. DatePicker/TimePicker are panels; this example uses Date/Time fields. The example includes selected and clearable values, removable tags and long multiple selections. Select/Cascader keep the same size height with `tagNowrap`. Long tag text uses ellipsis while removal icons remain available; tags scroll horizontally while clear and arrow controls stay outside the scrolling area. Hover, focus or tap truncated tag text to read its full content; dismiss with an outside click or Escape without changing the selected value. Restore values after clearing to repeat the comparison. Multiline text and wrapping multiple selections can grow with content.

<demo src="../../field-decorator/example/demos/ControlSizes.en-US.tsx"></demo>

### Field appearance and nested options

`hint` controls the floating label (defaults to `false`) and is suppressed by an outer Form label. An unset `status` inherits Form state; explicit `'default'` overrides it. TimeRange `separator` defaults to `~` and accepts an empty string. Fields default to `outline`; `filled` and `standard` remain explicit options.

The field owns values, defaults, open state, format, steps, bounds, disabled rules and readonly/disabled state. Set these directly on the field, not inside `timePickerProps` / `timeRangePickerProps`. Nested options customize presentation only; model/select/confirm callbacks cannot replace the field flow. Types reject owner properties and runtime filtering removes them, even when a top-level constraint is unset.

`pickerProps` accepts visual options such as `optionHeight` / `optionCount`, not `columns`, `fieldNames`, selection, `toolbar` or open state. `popupProps` accepts positioning, appearance and lifecycle callbacks, but not `open` / `defaultOpen` or open-update callbacks. Top-level `popupContainer` (including `false`) takes priority. Nested options in standalone time panels follow the same ownership rules.

<demo src="../example/demos/FieldAppearance.en-US.tsx"></demo>

Field interactions use one local controller: `onSelect` stages a draft; confirmation validates current rules before commit and Form change notification. Clearing uses the commit path with `undefined`, followed by `onClear`; it is blocked when readonly/disabled or not `clearable`. Readonly fields remain focusable; repeated `onFocus` / `onBlur` notifications are deduplicated. A pending controlled close request cannot repeat a commit.

The panel owns one draft and confirmation flow; presentation content only renders that state. Reconfirming an unchanged value fires `onConfirm` without an extra `onChange` callback.

### Time formats and 12-hour clocks

Compare minute, second and 12-hour displays. Distinguish midnight (12 AM) from noon (12 PM); model formats and step constraints remain separate.

Inherited, format-derived and effective-step defaults describe resolved behavior; raw Props may be `undefined`. Without `format`, the default is `HH:mm:ss`, or `hh:mm:ss a` with `use12Hours={true}`. Bounds use 24-hour clock times, separate from Date-family `valueFormat` / time-zone rules.

<demo src="../example/demos/FormatComparison.en-US.tsx"></demo>

### Visible wheel fields

`timeFields` controls time columns and their order on fields and standalone panels. Range endpoints share the configuration.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `timeFields` | `readonly TimePickerField[]`<br>`TimePickerField: 'hour' \| 'minute' \| 'second'` | According to the time format | Controls time wheels, including those embedded in calendars. |

Lists must be nonempty and unique. Explicit lists determine columns and order; only omitted props use defaults. Date and time fields cannot be mixed. Edits preserve hidden units in the full draft. Changing fields does not submit the model. Nested presentation props cannot override root field configuration.

Time `format` retains its string parsing/display/output protocol. `timeFields` changes columns only and retains hidden units represented in the model. Twelve-hour hour columns automatically include AM/PM.

<demo src="../example/demos/WheelVisibleFields.en-US.tsx"></demo>

### AM / PM

<demo src="../example/demos/AmPmFormats.en-US.tsx"></demo>

## Value model and selection rules

### Model types and literals

Date objects and millisecond timestamps are shown in local time. Edit a value and press Enter to see the formatted string in the model.

<demo src="../example/demos/TimeModelFormats.en-US.tsx"></demo>

### Hour/minute/second steps

With 12-hour display and a 5-hour step, hours remain anchored to midnight: 0/5/10/15/20, not restarted at noon. AM offers 12/05/10 and PM offers 03/08. Selecting 03 PM commits 15:30:00 because this demo retains `HH:mm:ss` as its model format. Changing the rules preserves the old 09:30:00; cancellation does not commit aligned candidates. Only confirmation writes the selected value. Enable Disable 15:00 to combine `disabledHours` with the step: 03 PM is unavailable while 08 PM still means 20:00. Turning off Accept controlled updates records proposals without changing the business value; re-enable it before confirming an accepted value. Proposal counts are not acceptance counts.

<demo src="../example/demos/DynamicTimeSteps.en-US.tsx"></demo>

### Time bounds

After tightening the minimum to 10:30:40, the field retains 10:30:38 but the panel cannot confirm it. Selecting and confirming the inclusive maximum 10:31:02 updates the model. Editing seconds to 00 and canceling keeps seconds 02.

`min` / `max` are optional strings, with no bound by default. Use 24-hour `HH:mm` or `HH:mm:ss`, independently of `format` / `use12Hours`. Both endpoints are inclusive; omitted seconds mean 00. Range endpoints are validated individually; `showNextDay` does not make the bounds wrap across midnight. Reversed bounds allow no commit; unparseable bounds are treated as unset.

Changing bounds does not rewrite the external model. Commits must satisfy bounds, steps and disabled callbacks. Hidden seconds are validated as 00. Use `hideDisabledOptions` to hide disabled choices.

<demo src="../example/demos/TimeBounds.en-US.tsx"></demo>

### Wheel constraints

<demo src="../example/demos/WheelLimits.en-US.tsx"></demo>

## Input and state control

### Interaction state comparison

Toggle disabled, read-only and error states, then interact with the same instance. Recovery controls remain outside the target; error appearance alone does not validate data.

<details>
<summary>Configuration details and limits</summary>

#### Interaction states

Use this example for selecting a time. Adjust disabled, read-only, error feedback and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

</details>

Set `editMode` on the field, FormItem or Form, in that order of precedence. The default is `popup`. Confirm to save a draft or cancel to keep the original value.

`beforeCommit(payload, done, context)` can guard saving the editor. FormItem validates the candidate first; invalid candidates keep the editor open. `open` / `defaultOpen` / `onOpenChange` control the editor. `renderRead` customizes read content.

Direct date/time fields retain existing confirmation policies. In popup editing, pure panels hide confirmation tools and the editor provides one confirm/cancel pair. Standalone DatePicker/DateRangePicker/TimePicker/TimeRangePicker retain panel APIs and confirmation without inheriting Form field presentation.

Mobile date fields and standalone date panels use `interactiveMode` to select scroll, paged, week-line, or wheel interaction; `editMode` controls only field editing.

<demo src="../example/demos/InteractionStates.en-US.tsx"></demo>

### Text entry

`inputEditable` defaults to `false`. When enabled in `editMode="direct"`, tap the input to type; use the clock button or ArrowDown to open the picker panel. Enter or blur commits; Escape cancels. Parsing, steps, bounds and disabled rules match panel selection. Invalid or rejected controlled edits restore the model value. Disabling editing, readonly or disabled state discards drafts. IME composition and moving between range inputs do not commit.

Inherits the nearest `dir="ltr|rtl"`; direction changes do not modify time or commit drafts. Hour, minute and second columns follow reading order, with Left/Right moving focus visually between columns. Wheels retain Up/Down and Home/End selection behavior. Existing confirmation configuration determines immediate commits. Popovers inherit source field direction.

<demo src="../example/demos/TimeTextEntry.en-US.tsx"></demo>

### Intro

Form time **field** that opens `TimePicker` in a bottom popup by default. Interaction matches Select picker mode: Cancel discards the draft; Confirm commits via `onValueChange`.

For time ranges, use [`TimeRange`](/en-US/components/time-range/). For panel-only, use [`TimePicker`](#time-picker). For time range panel, use [`TimeRangePicker`](/en-US/components/time-range/#time-range-picker).

### Default and controlled values

`defaultValue` initializes uncontrolled fields/panels once; subsequent edits are retained locally. `value` is authoritative when provided. `defaultOpen` initializes field visibility once. Controlled `open` requires the parent to handle `onOpenChange(open: boolean)`. `onClear` has no arguments. Panels support `disabled` for both range endpoints.

<demo src="../example/demos/TimeFieldDefaultState.en-US.tsx"></demo>

### Selection and commit

On the trigger, Enter / ArrowDown opens, Space opens on key release, and Escape cancels. Tab requests closure without blocking native navigation; direct mode uses an anchored popover and outside clicks discard its draft. Keys are scoped to the trigger, not window; composing input and custom interactive controls are ignored.

Field `onFocus` and `onBlur` callbacks fire once per transition. Moving between range endpoints stays within one field. Readonly fields remain focusable but cannot open for editing; disabling a focused field releases its focus state and notifies blur.

Fields and standalone panels revalidate the current format, steps and disabled rules at commit time. Text input follows the same rules. Changing constraints does not rewrite committed values. Reversed ranges are accepted only when `showNextDay` is enabled; otherwise a red footer message is shown and confirmation is disabled. Endpoints are never swapped. Clearing commits `undefined` regardless of candidate restrictions, but still respects readonly/disabled state.

`onSelect(value, date)` reports user draft selection; `onChange(value, date)` reports a committed value. Both single and range fields clear to `undefined` unless `emptyValue` is configured, with an `undefined` date argument and a no-argument `onClear` callback. Date arguments represent local clock times (not next-day calendar arithmetic). Fields default to explicit confirmation; `disableConfirm` commits a valid choice immediately and requests close. Range confirmation rejects reversed endpoints unless `showNextDay` is enabled. Controlled `open` still requires parent acceptance. Standalone panels also default to confirmation; `disableConfirm` commits immediately without closing the panel.

<demo src="../example/demos/SelectionEvents.en-US.tsx"></demo>

Replacing the model from the parent resets the draft without firing `onSelect` or `onChange`. The example includes an external-update button; confirming a user selection remains a separate action.

### Multiple independent fields

The example displays each field's model separately. Cancel discards only the current draft, and clear affects only the current field. Fields do not share models or drafts.

<demo src="../example/demos/IndependentTimeFields.en-US.tsx"></demo>

`format` parses string models and controls display and emitted strings. The default is `HH:mm:ss`; with `use12Hours` and no explicit format it is `hh:mm:ss a`. Use `HH:mm` to serialize minutes, `timeFields` to hide wheel seconds, `hh:mm A` for uppercase AM/PM, and `[Time] HH:mm` for literal text. Models accept formatted strings, local `Date` objects, or millisecond timestamps; output is always a formatted string (an array for ranges). Invalid input is not normalized or written back. `min`/`max` remain 24-hour `HH:mm[:ss]` strings, and disabled callbacks always receive actual hours 0–23.

### With FormItem

<demo src="../example/demos/WithFormItem.en-US.tsx"></demo>

Disabled callbacks are `disabledHours`, `disabledMinutes` and `disabledSeconds`. Views respect inclusive same-day `min`/`max`. Overnight ranges use `showNextDay`. Hidden seconds are evaluated as zero. Opening a field aligns its draft to a valid candidate without writing the external model; confirmation validates again. Empty or invalid drafts cannot be confirmed after rules change.

### Copying and editing

Use `openTriggerTarget` to control pointer opening independently. In `icon` mode, clicking, focusing and typing do not automatically open the panel. `inputEditable` still controls editing. The suffix button, explicit keyboard commands and controlled `open` can open it.

<demo src="../example/demos/OpenTriggerTarget.en-US.tsx"></demo>

### Intro

Form field: [`Time`](/en-US/components/time/). Time range field: [`TimeRange`](/en-US/components/time-range/). Time range panel: [`TimeRangePicker`](/en-US/components/time-range/#time-range-picker).

## TimePicker {#time-picker}

### Basic Usage

<demo src="../example/demos/PickerBasic.en-US.tsx"></demo>

### Panel confirmation and disabled options

For a pending single-value draft, enabling readonly, hiding disabled hours or switching to immediate mode does not submit the old draft. Unlocking does not submit it either; the next valid selection commits once. Wheel updates preserve the same draft without updating the parent model.

<demo src="../example/demos/TimePanelDemo.en-US.tsx"></demo>

The standalone panel owns its draft and commit state directly. External model replacement resets the draft without firing selection or change callbacks. Read-only and disabled states block selection and confirmation. The wheel view does not create a second draft.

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
