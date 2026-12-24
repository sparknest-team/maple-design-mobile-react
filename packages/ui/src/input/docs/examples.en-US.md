## Basic examples

### Basic Usage

Default length counts UTF-16 code units (an emoji usually uses 2). Default truncation never splits a valid surrogate pair; a character that does not fit is omitted entirely. For grapheme-cluster counting and slicing, provide matching `wordLength` and `wordSlice` functions; custom slicing remains application-controlled.

<demo src="../example/basic.en-US.tsx"></demo>

### Form control size comparison

Compare Input, Button, Select, date/time fields and other single-line controls at the same size. Field variants share the height scale; Button uses outline here. DatePicker/TimePicker are panels; this example uses Date/Time fields. The example includes selected and clearable values, removable tags and long multiple selections. Select/Cascader keep the same size height with tagNowrap. Long tag text uses ellipsis while removal icons remain available; tags scroll horizontally while clear and arrow controls stay outside the scrolling area. Hover, focus or tap truncated tag text to read its full content; dismiss with an outside click or Escape without changing the selected value. Restore values after clearing to repeat the comparison. Multiline text and wrapping multiple selections can grow with content.

<demo src="../../field-decorator/example/demos/ControlSizes.en-US.tsx"></demo>

### Introduction

Use Input for single-line text entry. It supports multiple variants, floating hints, input types, states, and prefix or suffix content.

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical. Change the other settings to inspect combinations; input specimens share one model.

<details>
<summary>Configuration details and limits</summary>

#### Appearance combinations

Use this example for single-line form inputs. Adjust variant, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

</details>

Input exposes component styling variables; see [FieldDecorator](/en-US/components/field-decorator/) for container appearance.

Public types: `InputEmits`, `InputSlots`, `InputExpose`, `InputGroupSlots`, `InputPasswordEmits`, `InputPasswordSlots`, `InputPasswordExpose`.

<demo src="../example/appearance.en-US.tsx"></demo>

### Form Feedback

Use FormItem `feedback` and `validateStatus` for validation feedback. An outer FormItem label disables the Input floating hint to avoid duplicate labels.

When neither loading nor commit waiting is active, Input preserves native aria-busy metadata. Internal busy takes precedence over an external false hint. Setting aria-busy alone does not create an indicator or async task.

Supports `editMode`: `direct / popup`. Inherits FormItem/Form when unset; standalone usage defaults to direct. readPretty displays plain text; popup editing updates the controlled value after confirmation by default. Optional `beforeCommit` can intercept saving after candidate validation. See the Form documentation for usage and comparison demos.

<demo src="../example/form-feedback.en-US.tsx"></demo>

### Hint

With `hint`, the placeholder floats on focus or when a value exists. Disable it for native placeholder behavior.

<demo src="../example/floating-hint.en-US.tsx"></demo>

## Input content and layout

### Character Limit

<demo src="../example/rules.en-US.tsx"></demo>

`maxLength` accepts a finite nonnegative number or `{ length, errorOnly? }`; `0` means unlimited. Object `length` follows the same numeric constraint and `errorOnly` is an optional boolean. Invalid values fall back to no limit; null is treated as unset. Default slicing counts UTF-16 code units. Supply `wordLength / wordSlice` together for custom counting and slicing.

### Password Input

`MpInputPassword` adds visibility toggling with `visibility` / `defaultVisibility`, `visibilityToggle`, and `onVisibilityChange`. Other Input props and events are forwarded.

<demo src="../example/password.en-US.tsx"></demo>

### Prefix and Suffix

The input inherits `dir` from its page or local scope. Affixes, clear actions and input groups follow reading order. Runtime changes retain the native editor, focus and selection; the browser handles caret movement, mixed text and composition without swapping editing keys. Parent rerenders preserve the native composition buffer; older selection-restoration tasks do not overwrite a newer composition.

<demo src="../example/prefix-suffix.en-US.tsx"></demo>

### Custom Clear Icon

<demo src="../example/custom-clear-icon.en-US.tsx"></demo>

### Input Group

`MpInputGroup` passes `size`, `variant`, `disabled`, `readOnly`, and `hint` to child inputs unless overridden locally. Use `MpInputGroupLabel` for attached text.

<demo src="../example/group.en-US.tsx"></demo>

`InputGroupLabel` renders a span for content attached outside the input. Associate a visible name by matching FormItem `htmlFor` to the Input `id`, or use a native label with htmlFor/id. You can also provide `aria-label` explicitly.

### Group State Inheritance

Explicit child props override group defaults, including `false`. Nested groups inherit unspecified values.

<demo src="../example/group-state.en-US.tsx"></demo>

## Content and presentation

### Input Types

<demo src="../example/types.en-US.tsx"></demo>

## Value model and interaction

### Default value and v-model

`value` is the controlled value. It takes precedence, including an empty string. `defaultValue` initializes uncontrolled state only when the component is created; subsequent user input is stored internally. Changing `defaultValue` does not reset existing text. Remounting reads it again. Initialization emits no `onValueChange` and does not write to a parent form.

`modelModifiers={{ trim: true }}` trims `onValueChange` during input, while `onInput` reports the original text after length normalization. An uncontrolled editor may retain surrounding whitespace while editing and normalizes its local display on commit; committing does not repeat the same model proposal already reported. Controlled display follows the final parent value, and `onCommit` still denotes a commit.

For a form default, initialize the bound field, for example `const [text, setText] = useState("Beijing")`, then use `<MpInput value={text} onValueChange={setText} />`.

<demo src="../example/default-value.en-US.tsx"></demo>

### Clear icon and manual deletion

Set clear output to null. Clear with the icon, restore the initial value, then delete all text with Backspace. The model shows null for the icon and an empty string for manual deletion.

<demo src="../example/empty-value.en-US.tsx"></demo>

### Model Modifier

<demo src="../example/model-modifiers.en-US.tsx"></demo>

### Interaction state comparison

Toggle disabled, read-only and error states, then interact with the same instance. Recovery controls remain outside the target; error appearance alone does not validate data.

<details>
<summary>Configuration details and limits</summary>

#### Interaction states

Use this example for single-line form inputs. Adjust disabled, read-only, error feedback and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

</details>

<demo src="../example/state-lab.en-US.tsx"></demo>

### Body and event contract

Input notifies `input → onValueChange`. Clearing notifies `clear → input → onValueChange → onCommit` once each, with one corresponding Form notification. Clearing is blocked while readonly, disabled or composing. Rejected controlled proposals restore the native content, including input types without cursor APIs.

<demo src="../example/events.en-US.tsx"></demo>

### Native Attributes

IME composition preserves the native text being entered; external model updates do not replace it before composition completes. Existing formatting and controlled-owner acceptance apply after completion. Queued restoration from an earlier input cannot replace the text or caret of a later edit or composition. Length limits and modifiers retain their existing post-composition input/commit timing.

<demo src="../example/native-attributes.en-US.tsx"></demo>

### Commit approval

Cancellable hooks use `(payload, done, context)`: closure payloads contain `{ action }`, change/commit payloads contain `{ value, previousValue }`, and Popup uses `{ reason }`. Context provides `signal` and an optional original `event`. Return a boolean/Promise, or call done()/done(false). Synchronous void waits for done; Promise&lt;void&gt; allows the operation. First completion wins. Pending state controls loading/disabled automatically. Cancellation invalidates stale results. Button refs are not exposed.

<demo src="../example/commit-approval.en-US.tsx"></demo>

## Loading and waiting

### Loading

Toggle loading to compare the default indicator and bottom line. Input remains editable while loading.

<demo src="../example/loading.en-US.tsx"></demo>
