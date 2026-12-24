Collects, validates, and submits field data together with `FormItem`. When `FormItem` provides a `label`, an external label is rendered and the control's floating placeholder is disabled; otherwise controls keep their floating placeholder. Input and selection fields default to the `outline` variant.

## Basic examples

### Basic Form

Demonstrates unified validation across multiple form controls with submit and reset. A function rule returns `true` to pass, or an error string / `false` for business validation failure.

<demo src="../example/demos/FormBasic.en-US.tsx"></demo>

## Reading direction

### Compact account form

Inside a `Form` bound to `model`, use `compact` to switch the outer `FormItem`'s `layout` and `hideLabel`. Keep the inner field mounted and give its input an accessible name that also works when the outer label is hidden.

<demo src="../example/demos/FormCompactAccount.en-US.tsx"></demo>

## Form appearance and layout

### Layout switching and item overrides

`editMode` describes editing behavior: `direct` always shows the control; `popup` opens the mobile editor. `readPretty` is an independent boolean. `FormItem` and fields inherit the mode when omitted. Horizontal `FormItem` uses zero Row gutter by default, preserving 16px item spacing (explicit `rowProps.gutter` remains an override).

Reading direction and alignment: `contentAlign` accepts `start`, `center`, and `end` (default `start`), and `labelAlign` accepts `start` and `end` (default `end`). Default LTR placement stays unchanged while RTL follows reading order; item overrides and explicit label-column styles retain precedence, and direction changes preserve values, validation, and disabled/readonly state.

Combine `vertical`, `horizontal`, and `inline` layouts with `direct / popup` editing and the independent `readPretty` boolean to compare label, control, value, and wrapped-text alignment while retaining the same data. Notes can override the layout or inherit it. In `popup`, click a value to edit and confirm to save; `readPretty` displays plain text.

`contentAlign` switches values between `start`, `center`, and `end` in every field mode. `FormItem` inherits `Form` unless overridden. It positions compact controls and aligns field values; label alignment and help/error text stay independent. A field's explicit `textAlign` overrides the inherited alignment.

<demo src="../example/demos/FormLayoutComparison.en-US.tsx"></demo>

### Label and content decoration

<demo src="../example/demos/FormDecoration.en-US.tsx"></demo>

### Partial form section

Group only the onsite SOP, safety notice, and key points. The page uses Divider to separate subsequent fields. Switching between `heading-line`, `plain`, and `outline` or toggling the title marker preserves your entries. Fields inside `MpSection` keep their parent form layout, label widths, disabled state, and validation. The heading is optional. Folding and local layout overrides are not supported.

<demo src="../example/demos/FormPartialSection.en-US.tsx"></demo>

### Section header actions

The `extra` prop places actions at the right of the title. "Use template" fills the three onsite fields; "Clear" resets them. Edit the outside skill level, then use either action to verify that it stays unchanged.

<demo src="../example/demos/FormSectionActions.en-US.tsx"></demo>

### Label width strategies

Enter values, then switch between measured labels, responsive columns, and fixed widths: all three strategies retain the same form model. Edit the longest label or hide the contact field to observe remeasurement. Below 576px, the responsive strategy stacks labels above controls; fixed widths use 6rem with an 8rem contact-field override.

#### Responsive label columns

Horizontal layouts default to 5/24 label and 19/24 control columns; Maple defaults to `vertical`. Only `horizontal` uses column proportions and auto width. Responsive options use viewport breakpoints. `FormItem` overrides `Form`; Col/style objects replace inherited objects. `labelColFlex` overrides `autoLabelWidth`: unit strings set width, numbers are Col grow ratios, not pixels. The control fills the remainder. Hidden labels leave full-width controls. Automatic width updates on label changes or removal and stays isolated per form. Use `vertical` or a fixed width for long labels on narrow screens.

<demo src="../example/demos/FormLabelWidths.en-US.tsx"></demo>

## Fields and data model

### Multiple controls under one label

For mixed controls, give the visible label a unique ID and explicitly name a group with it. Give each control its own name as well. Use a unique ID for each `FormItem` instance.

<demo src="../example/demos/FormMixedFieldLabel.en-US.tsx"></demo>

### Text and numeric fields

<demo src="../example/demos/FormFieldText.en-US.tsx"></demo>

### Boolean and choice fields

<demo src="../example/demos/FormFieldChoice.en-US.tsx"></demo>

### Selection fields

<demo src="../example/demos/FormFieldSelection.en-US.tsx"></demo>

### Direct / popup selection summaries

<demo src="../example/demos/FormSelectionSummary.en-US.tsx"></demo>

### Hierarchical fields

<demo src="../example/demos/FormFieldTree.en-US.tsx"></demo>

### Date fields

<demo src="../example/demos/FormFieldDate.en-US.tsx"></demo>

### Time fields

<demo src="../example/demos/FormFieldTime.en-US.tsx"></demo>

### Progress and rating fields

<demo src="../example/demos/FormFieldRating.en-US.tsx"></demo>

### Attachment fields

<demo src="../example/demos/FormFieldUpload.en-US.tsx"></demo>

## Validation and submission

### Cross-field validation and native submit

"Pause cross-field validation" holds the confirmation rule until "Resolve cross-field result". Changing the source while waiting, resetting the form, or unmounting invalidates the pending native submission; confirm the current inputs and submit again.

When not paused, confirmation immediately compares the current source code. Change the source after a successful match, then validate only confirmation or submit again to observe the dependency error; correct confirmation and submit with Enter or the submit button. Native reset clears model values, feedback, and the displayed last-submission value, while the submission count remains cumulative.

<demo src="../example/demos/FormCrossField.en-US.tsx"></demo>

### Validate on clear

`validateTrigger="clear"` validates only when the user clicks a control's clear button, not while typing. Typing again does not automatically clear the error; validate explicitly or reset the form.

<demo src="../example/demos/FormClearTrigger.en-US.tsx"></demo>

### Form Controller

Use the Form instance to reset fields, clear validation, validate, and toggle disabled or readonly state.

<demo src="../example/demos/FormController.en-US.tsx"></demo>

### Form Events

Use Button's `htmlType="submit"` / `htmlType="reset"` to trigger native form events. The demo displays validation results and current model values; reset restores the initial values and clears errors.

<demo src="../example/demos/FormEvents.en-US.tsx"></demo>

## Field presentation and interaction

### Field presentation and confirmed commits

`Form`, `FormItem`, `Input`, and `Select` inherit presentation from field > `FormItem` > `Form`. When omitted, each field retains its own default. Maple supports `direct / popup`. Selection fields commit single choices immediately by default and multiple choices on confirmation; other fields retain their own confirmation behavior; `readPretty` displays reading content only. Select, Cascader, AutoComplete, Date/DateRange, and Time/TimeRange default to `popup`; other fields default to `direct`.

`editMode` only controls field editing and preserves `layout`, label widths, and grid proportions. In non-vertical layouts, labels are vertically centered against the field content; errors and help text do not affect alignment.

<demo src="../example/demos/FormFieldPresentation.en-US.tsx"></demo>

### edit-mode inheritance

`Form` supports `direct / popup`. Omission preserves field-specific defaults; explicit `Form` settings inherit into `FormItem` and fields, with explicit child values overriding. `readPretty` is reading presentation, separate from `readOnly` / `disabled`. Submitting with unfinished confirmation editing fails and preserves the draft; `reset` cancels editing.

### Presentation status

Explicit `validateStatus` overrides automatic presentation without changing validation results. Only `danger` shows errors; other statuses show `help`. Automatic validation goes `validating` -> `success` / `danger`; `clearValidate` restores the unvalidated state. A message-only `setFields` sets `danger`; empty `status` / `message` clears it. Explicit `validateStatus="success"` turns the border green, while automatic validation success keeps the default border and shows only the feedback icon when `feedback` is enabled; `validating` keeps the default border without triggering control loading.

<demo src="../example/demos/FormPresentationStatus.en-US.tsx"></demo>

### Standalone panel actions

<demo src="../example/demos/FormFieldPanelActions.en-US.tsx"></demo>

### Confirmation event source

<demo src="../example/demos/FormChangeSource.en-US.tsx"></demo>

## Dynamic and async fields

### Independent async fields

Explicit `validate()` or `validateField()`, as well as `clearValidate()` and `setFields()`, invalidate a pending older native submit so stale results never mix with the current model. A fresh native submit still waits for its own fields and notifies once.

"Resolve newest username / code" settles the latest task for that field, letting a newer submit finish before older results return. Native submit uses latest-submission-wins: starting another submit, editing model values or rules, calling `resetFields`, or unmounting while waiting invalidates the older `onSubmit` / `onSubmitSuccess` / `onSubmitFailed` continuation.

<demo src="../example/demos/FormAsyncFields.en-US.tsx"></demo>

### Disabled, readonly and asynchronous confirmation

<demo src="../example/demos/FormPresentationState.en-US.tsx"></demo>

### Async validation response order

This local Promise rule only accepts `admin` and never accesses the network. Automatic validation triggers are disabled. Validate `guest`, then `admin`; resolve the newest result before the oldest to check that an old error does not overwrite the latest field state.

Toggle `disabled` or `readOnly`, unmount and remount the field, or call `setFields` with an explicit server error while waiting, and interleave `validate()` with `validateField('name')` to observe field feedback and latest validation results.

<demo src="../example/demos/FormAsyncRace.en-US.tsx"></demo>

### Cross-page range boundaries

Compare date, month, and year ranges with 2027-01-01, 2026-12, and 2100 disabled. Disabled values cannot be endpoints, but a range may span them; navigate across pages to observe their disabled appearance.

<demo src="../example/demos/FormFieldRangeBoundaries.en-US.tsx"></demo>

### Async submit input ownership

A native submission owns the model and validation definitions it starts with. Changing model fields (including other fields and change-then-restore), replacing model/rules, changing `FormItem` rules/`required`/`field`, or adding/removing registered fields invalidates a waiting submission so its eventual settlement does not emit `onSubmit`, `onSubmitSuccess`, or `onSubmitFailed` or trigger automatic error scrolling. Submit again to validate the latest inputs.

<demo src="../example/demos/FormSubmitInputs.en-US.tsx"></demo>

### Dynamic field identity and reset

A reused `FormItem` automatically unregisters the old field and registers the new nonempty field; clearing `field` unregisters it. Each field path retains its first available initial value within that item instance; revisiting a field does not replace its initial value with current edits. `resetFields` clones that field baseline, including `0`, `false`, `null`, and missing/`undefined` values. Identity changes cancel its editor and invalidate old feedback and field-set callbacks.

<demo src="../example/demos/FormFieldIdentity.en-US.tsx"></demo>

## FormItem

### Intro

`FormItem` renders labels, validation rules, and errors. Use it with `Form` and form controls.

- Providing `label` renders an external label and automatically disables floating `Input` / `Select` hints.
- Without `label`, no external label is rendered and controls retain floating placeholders.

### External labels

Provide `label` for external labels and use `layout="vertical"` for vertical arrangement.

<demo src="../example/demos/FormVerticalLabel.en-US.tsx"></demo>

### Horizontal layout

Use `layout="horizontal"` for labels and controls side by side; individual `FormItem` layouts can override it.

<demo src="../example/demos/FormHorizontalLayout.en-US.tsx"></demo>

### Floating placeholders without label

Without `label`, no external label is rendered and `Input` retains its floating placeholder.

<demo src="../example/demos/FormFloatingPlaceholder.en-US.tsx"></demo>

### Help and extra content

`help` displays helper guidance; `extra` displays additional information.

<demo src="../example/demos/FormHelpExtra.en-US.tsx"></demo>

### Custom form controls

Use `useFormItem` for error state and validation triggers, and bind `describe(existingIds)` from `useFormErrorDescription()` to the interactive element's `aria-describedby` so existing descriptions are preserved while syncing the `FormItem` error ID. Read `mergedDisabled` / `mergedReadonly` / `mergedStatus` to inherit `Form` and `FormItem` state, bind `aria-invalid` when `mergedStatus === 'danger'`, and notify `eventHandlers.onChange` when toggling.

<demo src="../example/demos/FormCustomControl.en-US.tsx"></demo>

### Interactive state controls

Demonstrates whole-form state inheritance. Toggle `disabled` / `readOnly` with the same data. Controls remain enabled so editing can be restored. Error appearance alone does not validate `Form`.

<demo src="../example/demos/FormStateLab.en-US.tsx"></demo>

### Matching desktop/mobile scenarios

Click department, date, or time to open Popup. Edit and cancel, then edit and confirm, and compare the committed model below.

<demo src="../example/demos/FormPlatformPresentation.en-US.tsx"></demo>

### Complete inspection-task workflow

Fill, validate, confirm, simulate failure, and retry. Returning to edit preserves submitted records.

<demo src="../example/demos/InspectionTaskWorkflow.en-US.tsx"></demo>

### Empty markers and required validation

The API uses `-1` for no selection. Validate initially shows a required error; selecting a department makes validation pass. Clearing restores `-1` and validation fails again. `Form` supplies the recognition list, while each field specifies its clear output. Custom validators still receive the original value.

<demo src="../example/demos/FormEmptyValuesValidation.en-US.tsx"></demo>

### Reading placeholders and configuration inheritance

Initially in reading mode, Name inherits `Form`'s default dash, Code uses `FormItem`'s `Unassigned` text, Nickname uses the field's `Anonymous` text, and numeric zero stays visible. Changing placeholders affects only inheriting fields. Switching reading/editing does not change the model. Priority is field > `FormItem` > `Form`.

<demo src="../example/demos/FormReadingPlaceholders.en-US.tsx"></demo>
