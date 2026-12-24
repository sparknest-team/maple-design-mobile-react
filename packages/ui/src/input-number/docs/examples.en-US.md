Long-press stepping stops on release, cancellation, deactivation or unmounting. Starting a new hold replaces the previous one. Reactivation requires a new gesture instead of resuming an old hold. CSS motion variables do not control the repeat cadence.

InputNumber edits and commits numeric values.

- A defined `value` is controlled; `defaultValue` only initializes uncontrolled state. Drafts may differ while editing. A rejected proposal restores the parent value after commit. External updates never emit user events or trigger validation.
- By default, Enter or blur commits. With `modelEvent="input"`, complete numeric edits update immediately; `onCommit` still represents a commit. Enter followed by blur does not commit twice.
- Approved clearing notifies **clear → input → valueChange → change**. Clear is an action notification and is not emitted after a veto. A target equal to the current model does not invent change. The default clear value is undefined; explicit `emptyValue` may provide null or another supported numeric value.
- Intermediate signs and decimal points are preserved while editing. A trailing decimal point commits as a number; a lone sign/dot restores the previous value. Invalid text and non-finite numbers are never published. IME input is processed once after composition.
- Range limits win over precision. Decimal arithmetic runs in isolation; the public model remains a JavaScript number, not arbitrary-precision storage.
- `disabled`, `readOnly` and `size` inherit from InputGroup and Form. Explicit `false` overrides inheritance. `variant` and `hint` inherit InputGroup. An outer FormItem label suppresses a duplicate floating label.
- Mouse/touch long press stops on release, cancel, leave, window blur, deactivation, disposal or state changes. Button mode offers larger touch targets. Arrow keys step; Enter commits.

Native inputs always use `autocomplete="off"`; native attribute bags cannot enable autofill.

## Basic examples

### Basic states

<demo src="../example/demos/InputNumberDemo.en-US.tsx"></demo>

## Appearance and layout

### Appearance combinations

Use this example for quantities and numeric limits. Adjust variant, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

<demo src="../example/demos/NumberAppearance.en-US.tsx"></demo>

### Form control size comparison

Compare Input, Button, Select, date/time fields and other single-line controls at the same size. Field variants share the height scale; Button uses outline here. DatePicker/TimePicker are panels; this example uses Date/Time fields. The example includes selected and clearable values, removable tags and long multiple selections. Select/Cascader keep the same size height with tagNowrap. Long tag text uses ellipsis while removal icons remain available; tags scroll horizontally while clear and arrow controls stay outside the scrolling area. Hover, focus or tap truncated tag text to read its full content; dismiss with an outside click or Escape without changing the selected value. Restore values after clearing to repeat the comparison. Multiline text and wrapping multiple selections can grow with content.

<demo src="../../field-decorator/example/demos/ControlSizes.en-US.tsx"></demo>

### Control layouts

The numeric input inherits its source `dir`; step buttons follow reading order. Values, precision and vertical keys retain their meaning: ArrowUp increases and ArrowDown decreases. Neither values nor display strings are reversed.

IME composition preserves the native text being entered; external model updates do not replace it before completion. Existing formatting and controlled-owner acceptance apply afterward. Queued restoration from an earlier input cannot replace a later edit's text or caret. Numeric updates still follow `modelEvent`, with unchanged blur/Enter commit timing.

<demo src="../example/demos/Layouts.en-US.tsx"></demo>

### Sizes and variants

<demo src="../example/demos/FieldOptions.en-US.tsx"></demo>

## Numeric input and formatting

### Quantity controls and commit guards

`disableInput` prevents typing and clearing while keeping buttons and arrow keys usable. `disableIncrement` / `disableDecrement` block one direction; `incrementButton` / `decrementButton` control visibility and also block the hidden direction on the keyboard. `press={false}` disables repeat.

`onStep(value, direction, event)` reports accepted changes only. No event is emitted for rejected, blocked, hidden-direction or boundary operations, or external updates.

| Prop | Type | Default |
| --- | --- | --- |
| `disableInput` | `boolean` | `false` |
| `disableIncrement` | `boolean` | `false` |
| `disableDecrement` | `boolean` | `false` |
| `incrementButton` | `boolean` | `true` |
| `decrementButton` | `boolean` | `true` |
| `press` | `boolean` | `true` |

<demo src="../example/demos/QuantityControls.en-US.tsx"></demo>

### Formatting and slots

<demo src="../example/demos/FormattedQuantity.en-US.tsx"></demo>

### Small steps and boundaries

<demo src="../example/demos/NumberBoundaries.en-US.tsx"></demo>

### Empty markers and valid zero

Configure `emptyValues` and `emptyValue` when an API uses -1 for missing data. Initially the input is blank while the model remains -1. Set it to 0 to see a valid zero; clearing returns -1. A second field clears to a valid 0, showing that clear output need not mean missing data.

<demo src="../example/demos/EmptyMarkers.en-US.tsx"></demo>

## Interaction and forms

### Interaction states

Use this example for quantities and numeric limits. Adjust disabled, read-only, error feedback and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

<demo src="../example/demos/NumberStates.en-US.tsx"></demo>

### Controlled values and events

<demo src="../example/demos/ControlledEvents.en-US.tsx"></demo>

### Form inheritance

<demo src="../example/demos/FormInheritance.en-US.tsx"></demo>
