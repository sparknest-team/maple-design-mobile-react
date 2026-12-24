## Basic examples

### Basic Usage

Tapping either input opens the paired wheels. Editing only changes the draft until Confirm. Moving focus between inputs does not blur the whole field.

<demo src="../example/demos/TimeRangeExample.en-US.tsx"></demo>

### Range grouping

Choose an endpoint to edit with `endpoint`. With `part`, edit both times side by side.

See [`TimeRangePicker`](#time-range-picker) for panel style variables.

Range values stay `[start, end]`. LTR/RTL changes affect layout without swapping endpoints or changing cross-day meaning. Time columns and start/end panels follow reading order. Left/Right moves focus visually, including across endpoints; Up/Down retains wheel selection semantics. Existing draft/confirmation configuration is preserved, and popovers inherit source field direction.

<demo src="../example/demos/RangeGrouping.en-US.tsx"></demo>

## Appearance and presentation

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

### Field appearance and nested options

`hint` controls the floating label (default `false`) and is suppressed by an outer Form label. An unset `status` inherits Form state; explicit `'default'` overrides it. TimeRange `separator` defaults to ` ~ ` and accepts an empty string. Fields default to `outline`; `filled` and `standard` remain explicit options.

The field owns values, defaults, open state, format, steps, bounds, disabled rules and readonly/disabled state. Set these directly on the field, not inside `timeRangePickerProps`. Nested options customize presentation only; model/select/confirm listeners cannot replace the field flow. Types reject owner properties and runtime filtering removes them, even when a top-level constraint is unset.

`pickerProps` accepts visual options such as `optionHeight`/`optionCount`, not `columns`, `fieldNames`, selection, `toolbar` or open state. `popupProps` accepts positioning, appearance and lifecycle callbacks, but not `open`/`defaultOpen` or open-update listeners. Top-level `popupContainer` (including `false`) takes priority. Nested options in standalone time panels follow the same ownership rules.

<demo src="../example/demos/FieldAppearance.en-US.tsx"></demo>

Field interactions use one local controller: `onSelect` stages a draft; confirmation validates current rules before commit and Form change notification. Clearing uses the commit path with `undefined`, followed by `onClear`; it is blocked when readonly/disabled or not `clearable`. Readonly fields remain focusable; repeated `onFocus`/`onBlur` notifications are deduplicated. A pending controlled close request cannot repeat a commit.

The panel owns one draft and confirmation flow; presentation content only renders that state. Reconfirming an unchanged value emits `onConfirm` without an extra `onChange` event.

### Range formats and 12-hour clocks

Compare minute, second and 12-hour range displays and edit both endpoints. Next-day rules and model formats remain separate.

Inherited, format-derived and effective-step defaults describe resolved behavior; raw Props may be `undefined`. Without `format`, the default is `HH:mm:ss`, or `hh:mm:ss a` with `use12Hours={true}`. Bounds use 24-hour clock times, separate from Date-family `valueFormat`/time-zone rules.

<demo src="../example/demos/RangeClockFormats.en-US.tsx"></demo>

### Visible wheel fields

Both endpoints use the same `timeFields`. Showing only hours and minutes preserves existing seconds. To save minute-only strings, set `format="HH:mm"`.

<demo src="../example/demos/VisibleRangeWheels.en-US.tsx"></demo>

### Custom separator

<demo src="../example/demos/Separator.en-US.tsx"></demo>

### Next-day marker

When the end time is earlier than the start, `showNextDay` treats the end as the next day and shows a next-day marker while preserving endpoint order. Without it, the draft is preserved, a red footer message is shown and confirmation is disabled. Now always updates only the active endpoint.

<demo src="../example/demos/OvernightRange.en-US.tsx"></demo>

The demo enables text entry and shows the model, preserving 22:00 to next-day 06:00 endpoint order. Clearing returns `undefined`; Reset restores the range. `showNextDay` describes clock ordering and the label, not automatic next-day calendar arithmetic.

## Value model and selection rules

### Model types and literals

<demo src="../example/demos/TimeRangeModelFormats.en-US.tsx"></demo>

### Hour/minute/second steps

<demo src="../example/demos/RangeWheelSteps.en-US.tsx"></demo>

Switch to a 12-hour panel without changing minute/second intervals. The explicit `HH:mm:ss` format still controls the model; AM/PM choices map to the corresponding 24-hour value.

`format` parses string models and controls display and emitted strings. The default is `HH:mm:ss`; with `use12Hours` and no explicit format it is `hh:mm:ss a`. Use `HH:mm` to serialize minutes, `timeFields` to hide wheel seconds, `hh:mm A` for uppercase AM/PM, and `[Time] HH:mm` for literal text. Models accept formatted strings, local Date objects, or millisecond timestamps; output is always a formatted string (an array for ranges). Invalid input is not normalized or written back. `min`/`max` remain 24-hour `HH:mm[:ss]` strings, and disabled callbacks always receive actual hours 0-23.

### Time bounds

`min` / `max` are optional strings, with no bound by default. Use 24-hour `HH:mm` or `HH:mm:ss`, independently of `format`/`use12Hours`. Both endpoints are inclusive; omitted seconds mean `00`. Range endpoints are validated individually; `showNextDay` does not make the bounds wrap across midnight. Reversed bounds allow no commit; unparseable bounds are treated as unset.

Changing bounds does not rewrite the external model. Commits must satisfy bounds, steps and disabled callbacks. Hidden seconds are validated as `00`. Use `hideDisabledOptions` to hide disabled choices.

<demo src="../example/demos/TimeBounds.en-US.tsx"></demo>

### Wheel constraints

<demo src="../example/demos/DependentRangeChoices.en-US.tsx"></demo>

## Content and presentation

### With FormItem

<demo src="../example/demos/WithFormItem.en-US.tsx"></demo>

Disabled callbacks use `disabledHours`, `disabledMinutes`, and `disabledSeconds`. Both views respect inclusive same-day `min`/`max`. Overnight ranges use `showNextDay`. Hidden seconds are evaluated as zero. Opening a field aligns its draft to a valid candidate without writing the external model; confirmation validates again. Empty or invalid drafts cannot be confirmed after rules change.

## Input and state control

### Interaction state comparison

Toggle disabled, read-only and error states, then interact with the same instance. Recovery controls remain outside the target; error appearance alone does not validate data.

Set `editMode` on the field, FormItem or Form, in that order of precedence. The default is `popup`. Confirm to save a draft or cancel to keep the original value.

`beforeCommit(payload, done, context)` can guard saving the editor. FormItem validates the candidate first; invalid candidates keep the editor open. `open` / `defaultOpen` / `onOpenChange` control the editor. `renderRead={({ value, text }) => ...}` customizes read content.

Direct date/time fields retain existing confirmation policies. In `popup` mode, pure panels hide confirmation tools and the editor provides one confirm/cancel pair. Standalone `DatePicker`/`DateRangePicker`/`TimePicker`/`TimeRangePicker` retain panel APIs/confirmation without inheriting Form field presentation.

<demo src="../example/demos/InteractionStates.en-US.tsx"></demo>

### Text entry

`inputEditable` defaults to `false`. When enabled, tap the input to type; use the clock button or ArrowDown to open the picker panel. Enter or blur commits; Escape cancels. Parsing, steps, bounds and disabled rules match panel selection. Invalid or rejected controlled edits restore the model value. Disabling editing, readonly or disabled state discards drafts. IME composition and moving between range inputs do not commit.

<demo src="../example/demos/TimeRangeTextEntry.en-US.tsx"></demo>

### Intro

Form time-range **field**. Cancel discards the draft; Confirm writes the controlled value.

The popup uses [`TimeRangePicker`](#time-range-picker) as the panel. The header shows the start and end times. With one wheel group, tap a header to switch endpoints. With paired wheels, use the wheel for the endpoint Now should update.

- Uses column wheels by default (hour / minute / second)

### Default and controlled values

`defaultValue` initializes uncontrolled fields/panels once; subsequent edits are retained locally. `value` is authoritative when provided. `defaultOpen` initializes field visibility once. Controlled `open` requires the parent to accept `onOpenChange(open: boolean)` requests. `onClear` has no arguments. Panels support `disabled` for both range endpoints.

<demo src="../example/demos/TimeRangeDefaultState.en-US.tsx"></demo>

Use the acceptance switches to reject value or visibility requests independently. Rejected requests leave parent state unchanged; proposals are shown separately. Reopening restores the parent model. A close request does not imply parent acceptance.

When the parent rejects closing, repeated confirmation without a new selection does not commit again. A fresh time selection starts a new transaction that can be confirmed while the panel remains open.

### Selection and commit

Field `onFocus` and `onBlur` events fire once per transition. Moving between range endpoints stays within one field. Readonly fields remain focusable but cannot open for editing; disabling a focused field releases its focus state and notifies blur.

Fields and standalone panels revalidate the current format, steps and disabled rules at commit time. Text input follows the same rules. Changing constraints does not rewrite committed values. Reversed ranges are accepted only when `showNextDay` is enabled; otherwise a red footer message is shown and confirmation is disabled. Endpoints are never swapped. Clearing commits `undefined` regardless of candidate restrictions, but still respects readonly/disabled state.

`onSelect(value, dates)` reports user draft selection; `onChange(value, dates)` reports a committed value. Both single and range fields clear to `undefined`, with an undefined date argument and a no-argument `onClear` event. Date arguments represent local clock times (not next-day calendar arithmetic). Fields default to explicit confirmation; `disableConfirm` commits a valid choice immediately and requests close. Range confirmation rejects reversed endpoints unless `showNextDay` is enabled. Controlled `open` still requires parent acceptance. Standalone panels also default to confirmation; `disableConfirm` commits immediately without closing the panel.

<demo src="../example/demos/SelectionEvents.en-US.tsx"></demo>

Replacing the model from the parent resets the draft without emitting `onSelect` or `onChange`. The example includes an external-update button; confirming a user selection remains a separate action.

### Copying and editing

Use `openTriggerTarget` to control pointer opening independently. In `icon` mode, clicking, focusing and typing do not automatically open the panel. `inputEditable` still controls editing. The suffix button, explicit keyboard commands and controlled `open` can open it.

<demo src="../example/demos/OpenTriggerTarget.en-US.tsx"></demo>

## TimeRangePicker {#time-range-picker}

### Panel confirmation and disabled options

Headers follow hour/minute/second format and align with both wheel groups; 12-hour mode adds AM/PM. A small dot beside the caption marks the active wheel group. Left edits start, right edits end; cross-day status appears below the right group.

Range panels provide Now by default. Start is initially current; using the right wheel makes end current. Now changes only that endpoint's draft. Even with `disableConfirm`, Now/subsequent edits require confirmation; cancel discards them. Format/step/disabling rules apply, and next-day/order checks update immediately. Fields, independent panels and popups behave alike; top-level `showNowButton={false}` hides it. Custom `renderActions` can use `selectNow()`/`nowDisabled`.

<demo src="../example/demos/TimeRangePanelDemo.en-US.tsx"></demo>

Toggling readonly, hiding disabled options, or enabling `disableConfirm` does not commit an existing draft. Unlocking also leaves the model unchanged. With immediate mode enabled, the next valid user selection commits. Readonly preserves the current draft; hiding forbidden options changes candidate visibility, not the committed value.

Switching between wheels preserves both draft endpoints and the active endpoint without confirming. Readonly remains effective after switching. An external model replacement updates either presentation instead of retaining the old draft.

The standalone panel owns its draft and commit state directly. External model replacement resets the draft without emitting selection or change events. Read-only and disabled states block selection and confirmation.

### Column wheels with seconds

<demo src="../example/demos/TimeRangeSeconds.en-US.tsx"></demo>

`TimeRangePicker` is also available through the static member `TimeRange.Picker`.

### Introduction

A standalone embeddable time-range panel. In paired mode, the captions show both times. Use either wheel group to choose which endpoint Now updates.

- Defaults to column wheels: hour/minute/second

Form field: [`TimeRange`](/en-US/components/time-range/). Single time panel: [`TimePicker`](/en-US/components/time/#time-picker).

### Basic usage

```tsx
import { useState } from 'react'

export default function App() {
  const [range, setRange] = useState(['09:00', '18:00'])

  return <MpTimeRangePicker format="HH:mm" value={range} onValueChange={setRange} />
}
```

### 24-hour format and seconds

```tsx
import { useState } from 'react'

export default function App() {
  const [range, setRange] = useState(['09:00:00', '18:00:00'])

  return <MpTimeRangePicker format="HH:mm:ss" value={range} onValueChange={setRange} />
}
```

### Readonly

```tsx
import { useState } from 'react'

export default function App() {
  const [range, setRange] = useState(['09:00', '18:00'])

  return <MpTimeRangePicker format="HH:mm" value={range} onValueChange={setRange} readOnly />
}
```

### Next-day marker

```tsx
import { useState } from 'react'

export default function App() {
  const [range, setRange] = useState(['22:00', '06:00'])

  return <MpTimeRangePicker format="HH:mm" value={range} onValueChange={setRange} showNextDay />
}
```

With `showNextDay`, an earlier end is next day and marked accordingly. Otherwise a bottom red warning disables confirmation. Selection/confirmation never swap endpoints; Now updates only the current endpoint.

### Actions

```tsx
import { useState } from 'react'

export default function App() {
  const [range, setRange] = useState(['09:00', '18:00'])

  return (
    <MpTimeRangePicker
      format="HH:mm"
      value={range}
      onValueChange={setRange}
      renderActions={({ confirm, canConfirm }) => (
        <MpButton status="primary" variant="text" disabled={!canConfirm} onClick={confirm}>
          Confirm
        </MpButton>
      )}
    />
  )
}
```
