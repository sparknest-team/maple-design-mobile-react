Native inputs always use `autocomplete="off"`; native attribute bags cannot enable autofill.

### Introduction

A multiline plain-text editor for comments, feedback, and other longer content.

## Basic examples

### Basic usage and value models

Use `value` for a controlled value and `defaultValue` for an uncontrolled initial value.

`modelModifiers={{ trim: true }}` trims `onValueChange` during input, while `onInput` reports the original text after length normalization. An uncontrolled editor may retain surrounding whitespace while editing and normalizes its local display on commit; committing does not repeat the same model proposal already reported. Controlled display follows the final parent value, and `onCommit` still denotes a commit.

Default length counts UTF-16 code units (an emoji usually uses 2). Default truncation never splits a valid surrogate pair; a character that does not fit is omitted entirely. For grapheme-cluster counting and slicing, provide matching `wordLength` and `wordSlice` functions; custom slicing remains application-controlled.

<demo src="../example/demos/TextareaDemo.en-US.tsx"></demo>

## Appearance and states

### Hint

<demo src="../example/demos/TextareaHint.en-US.tsx"></demo>

### Sizes

<demo src="../example/demos/TextareaSizes.en-US.tsx"></demo>

### States

<demo src="../example/demos/TextareaStatus.en-US.tsx"></demo>

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical. Change the other settings to inspect combinations; input specimens share one model.

<details>
<summary>Configuration details and limits</summary>

#### Appearance combinations

Use this example for notes and multi-line descriptions. Adjust variant, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

</details>

The textarea inherits source `dir`, aligns text to inline start and its counter to inline end. Runtime direction changes retain the native editor, focus and selection; native caret and newline keys keep their meanings.

<demo src="../example/demos/TextareaAppearance.en-US.tsx"></demo>

## Content and presentation

### Length and resize

<demo src="../example/demos/TextareaLengthModes.en-US.tsx"></demo>

`maxLength` accepts a finite nonnegative number or `{ length, errorOnly? }`; `0` means unlimited. Object `length` follows the same numeric constraint and `errorOnly` is an optional boolean. Invalid values fall back to no limit; null is treated as unset. Default slicing counts UTF-16 code units. Supply `wordLength / wordSlice` together for custom counting and slicing.

## Interaction and control

### Interaction states

Use this example for notes and multi-line descriptions. Adjust disabled, read-only, error feedback and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

Clearing in the popup updates the bound value when you confirm. Cancel keeps the original value.

Set `editMode` on the field, FormItem or Form, in that order of precedence. The default is `direct`. Confirm to save a draft or cancel to keep the original value.

FormItem validates the candidate first and keeps editing open on failure; `beforeCommit` approval runs after validation succeeds. See the property section for approval parameters and completion rules.

`open / defaultOpen / onOpenChange` control and report editor visibility; `renderRead={(value, text) => ...}` customizes reading content. See Form for composed examples.

`--mp-field-caret-color` defaults to `currentColor` and sets shared caret color. `--mp-textarea-caret-color` overrides this component, default `var(--mp-field-caret-color)`.

<demo src="../example/demos/TextareaInteractionStates.en-US.tsx"></demo>

### Auto Size

Auto sizing converts the measured box to the actual CSS box model, counting padding and the top/bottom borders once. Explicit `minRows / maxRows` override the theme minimum; excess content scrolls within the row cap. Turning auto size off restores native height and the platform resize default. Compare both box models, fill six lines, and switch the cap.

<demo src="../example/demos/TextareaAutoSizeModes.en-US.tsx"></demo>

### Body and event contract

Input notifies `input → onValueChange`. Clearing notifies `clear → input → onValueChange → onCommit` once each, with one corresponding Form notification. Clearing is blocked while readonly, disabled or composing. Rejected controlled proposals restore the native content, including input types without cursor APIs.

<demo src="../example/demos/TextareaEventLog.en-US.tsx"></demo>

## Value model and interaction

### Dynamic empty values

Changing `emptyValue` (including its factory) affects the next clear operation. Changing `emptyValues` reformats the existing model without emitting a model update. Direct clear publishes immediately; deferred clear remains a draft until confirmation.

<demo src="../example/demos/TextareaEmptyValues.en-US.tsx"></demo>
