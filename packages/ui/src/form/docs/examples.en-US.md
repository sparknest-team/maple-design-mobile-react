Collects, validates, and submits field data together with `FormItem`. When `FormItem` provides a `label`, an external label is rendered and the control's floating placeholder is disabled; otherwise controls keep their floating placeholder. Input and selection fields default to the `outline` variant.

## Basic examples

### Basic Form

Demonstrates unified validation across multiple form controls with native submit and reset; a function rule returns `true` to pass or an error string / `false` when validation fails.

<demo src="../example/demos/FormBasic.en-US.tsx"></demo>

## Form appearance and layout

### Layout switching and item overrides

Switch between `vertical`, `horizontal`, and `inline` layouts alongside `direct / popup` editing, independent `readPretty` display, and `contentAlign`; the notes item can override or inherit the form layout.

<demo src="../example/demos/FormLayoutComparison.en-US.tsx"></demo>

### Compact account form

Inside a `Form` bound to `model`, use `compact` to switch the outer `FormItem`'s `layout` and `hideLabel` while keeping the inner field mounted with an accessible name.

<demo src="../example/demos/FormCompactAccount.en-US.tsx"></demo>

### Label and content decoration

Demonstrates `required`, `showColon`, `tooltip`, and custom content arrangement with `contentFlex={false}`.

<demo src="../example/demos/FormDecoration.en-US.tsx"></demo>

### Partial form section

Use `MpSection` to group a subset of fields and switch between `heading-line`, `plain`, and `outline` styles or toggle the title marker while keeping parent form layout, disabled state, and validation.

<demo src="../example/demos/FormPartialSection.en-US.tsx"></demo>

### Section header actions

Place "Use template" and "Clear" actions in the section header via `extra`; both operate only on the section fields while leaving the outside skill level unchanged.

<demo src="../example/demos/FormSectionActions.en-US.tsx"></demo>

### Label width strategies

Switch between measured labels, responsive columns, and fixed widths while sharing the same form model; edit the longest label or hide Contact to observe remeasurement.

<demo src="../example/demos/FormLabelWidths.en-US.tsx"></demo>

## Fields and data model

### Multiple controls under one label

For mixed controls, assign a unique ID to the visible label and associate the group with `aria-labelledby`, while giving each control its own accessible name.

<demo src="../example/demos/FormMixedFieldLabel.en-US.tsx"></demo>

### Text and numeric fields

Edit single-line text, multiline notes, a quantity, and a six-digit code to see each committed value in the shared model.

<demo src="../example/demos/FormFieldText.en-US.tsx"></demo>

### Boolean and choice fields

Switch how the form edits the switch, checkbox, checkbox group, and radio group; committed values update the shared model below.

<demo src="../example/demos/FormFieldChoice.en-US.tsx"></demo>

### Selection fields

Filter grouped options, select up to three devices, enter a team name, or clear the staff field.

<demo src="../example/demos/FormFieldSelection.en-US.tsx"></demo>

### Direct / popup selection summaries

Inline menus render options only while the input owns tags and clearing; popup editors keep the selected-items summary and clear action until confirmed.

<demo src="../example/demos/FormSelectionSummary.en-US.tsx"></demo>

### Hierarchical fields

Filter and select regions, comparing storing leaf values with storing full region paths.

<demo src="../example/demos/FormFieldTree.en-US.tsx"></demo>

### Date fields

Compare a date, a date range, a date and time, and a date and time range; changing the form edit mode preserves each field's committed value.

<demo src="../example/demos/FormFieldDate.en-US.tsx"></demo>

### Time fields

Edit a time and a time range in the same form, switching between direct and deferred editing before confirming values into the model.

<demo src="../example/demos/FormFieldTime.en-US.tsx"></demo>

### Progress and rating fields

Adjust the progress and rating to see how both committed values update the same model.

<demo src="../example/demos/FormFieldRating.en-US.tsx"></demo>

### Attachment fields

Add or remove local files, then check their names and statuses after confirming the edit.

<demo src="../example/demos/FormFieldUpload.en-US.tsx"></demo>

## Validation and submission

### Cross-field validation and native submit

"Pause cross-field validation" simulates async checking with manual resolution; editing source while waiting, resetting, or unmounting invalidates the pending submission.

<demo src="../example/demos/FormCrossField.en-US.tsx"></demo>

### Validate on clear

`validateTrigger="clear"` validates only when clicking the clear button rather than while typing; validate explicitly or reset the form to clear the error.

<demo src="../example/demos/FormClearTrigger.en-US.tsx"></demo>

### Form Controller

Use the Form instance to reset fields, clear validation, trigger validation, and toggle disabled or read-only states.

<demo src="../example/demos/FormController.en-US.tsx"></demo>

### Form Events

Use Button's `htmlType="submit"` and `htmlType="reset"` to trigger native form events and inspect validation results and model values.

<demo src="../example/demos/FormEvents.en-US.tsx"></demo>

## Field presentation and interaction

### Field presentation and confirmed commits

Combine `editMode` (`direct` / `popup`), `readPretty`, and `layout` with item-level overrides; canceling a popup editor discards uncommitted changes.

<demo src="../example/demos/FormFieldPresentation.en-US.tsx"></demo>

### Presentation status

Explicit `validateStatus` (`success` / `warning` / `danger` / `validating`) controls visual presentation only without changing actual validation results.

<demo src="../example/demos/FormPresentationStatus.en-US.tsx"></demo>

### Standalone panel actions

Compare default panel actions with custom action buttons rendered via `renderActions`.

<demo src="../example/demos/FormFieldPanelActions.en-US.tsx"></demo>

### Confirmation event source

Open a field in popup mode, edit and save it, and inspect the recorded confirmation event source.

<demo src="../example/demos/FormChangeSource.en-US.tsx"></demo>

## Dynamic and async fields

### Independent async fields

Two independent local Promise rules resolve manually, demonstrating latest-submission-wins native submit and imperative validation aggregation.

<demo src="../example/demos/FormAsyncFields.en-US.tsx"></demo>

### Disabled, readonly and asynchronous confirmation

Choose an async `beforeCommit` save outcome or disable, lock, or reset the form while waiting to observe whether the draft commits.

<demo src="../example/demos/FormPresentationState.en-US.tsx"></demo>

### Async validation response order

Validate a username other than `admin`, then validate `admin`; resolve the newest check before the oldest to verify stale errors do not overwrite newer results.

<demo src="../example/demos/FormAsyncRace.en-US.tsx"></demo>

### Cross-page range boundaries

Compare date, month, and year ranges with 2027-01-01, 2026-12, and 2100 disabled: disabled values cannot be endpoints, while ranges can span across them.

<demo src="../example/demos/FormFieldRangeBoundaries.en-US.tsx"></demo>

### Async submit input ownership

Edit the input while waiting and resolve the stale task: submissions remain at 0 until you submit again and resolve the new check.

<demo src="../example/demos/FormSubmitInputs.en-US.tsx"></demo>

### Dynamic field identity and reset

Reuse a single `FormItem` across fields `a` and `b`; each bound field tracks and restores its own first-seen initial value on reset.

<demo src="../example/demos/FormFieldIdentity.en-US.tsx"></demo>

## FormItem

### External labels

Provide `label` for external labels arranged vertically with `layout="vertical"`.

<demo src="../example/demos/FormVerticalLabel.en-US.tsx"></demo>

### Horizontal layout

Use `layout="horizontal"` to arrange labels and controls side by side.

<demo src="../example/demos/FormHorizontalLayout.en-US.tsx"></demo>

### Floating placeholders without label

Without `label`, no external label is rendered and Input keeps its floating placeholder.

<demo src="../example/demos/FormFloatingPlaceholder.en-US.tsx"></demo>

### Help and extra content

`help` displays helper text and `extra` displays supplementary information.

<demo src="../example/demos/FormHelpExtra.en-US.tsx"></demo>

### Custom form controls

Integrate custom controls with error states, disabled/read-only inheritance, and validation triggers via `useFormItem` and `useFormErrorDescription`.

<demo src="../example/demos/FormCustomControl.en-US.tsx"></demo>

### Interactive state controls

Toggle whole-form `disabled` and `readOnly` states to observe inheritance with the same field data.

<demo src="../example/demos/FormStateLab.en-US.tsx"></demo>

### Matching desktop/mobile scenarios

Open department, date, or time popups, edit and cancel, then edit and confirm to compare the committed model below.

<demo src="../example/demos/FormPlatformPresentation.en-US.tsx"></demo>

### Complete inspection-task workflow

Fill, validate, confirm, simulate save failure, and retry; returning to edit preserves submitted records.

<demo src="../example/demos/InspectionTaskWorkflow.en-US.tsx"></demo>

### Empty markers and required validation

The API uses `-1` for empty selection; validating initially fails as required, passes after selecting a department, and resets to `-1` when cleared.

<demo src="../example/demos/FormEmptyValuesValidation.en-US.tsx"></demo>

### Reading placeholders and configuration inheritance

Demonstrates `emptyText` precedence in reading mode (field > FormItem > Form) while keeping numeric `0` visible.

<demo src="../example/demos/FormReadingPlaceholders.en-US.tsx"></demo>

## Additional examples

### Notification settings form

Demonstrates controlled switches, form-level disabling with item-level override, and native submit/reset state.

<demo src="../example/demos/FormDemo.en-US.tsx"></demo>

### Nested field names and error scrolling

Demonstrates nested field paths and automatic scroll-to-error behavior on failed validation.

<demo src="../example/demos/FieldScroll.en-US.tsx"></demo>

### Shared label with dynamically added control

Click the shared label to focus the native email input, then add a phone input so the visible label names the whole group.

<demo src="../example/demos/FormNamedGroup.en-US.tsx"></demo>

### Slider label and help panel

Click Delivery distance to focus the slider while the mileage note renders in a dedicated help area.

<demo src="../example/demos/FormPortalSliderLabel.en-US.tsx"></demo>

### Layout and item overrides

Switch the form layout, lock the form, or show saved values while keeping the delivery note vertical and editable.

<demo src="../example/demos/FormLayoutState.en-US.tsx"></demo>

### Custom form field

Integrate a custom native input with single-field validation and reset via `useFormItem` and `FormItemInstance`.

<demo src="../example/demos/FormFieldDemo.en-US.tsx"></demo>

### Cross-field submission validation

Validate a field against another field in the same form model using a function rule on submit.

<demo src="../example/demos/CrossFieldSubmit.en-US.tsx"></demo>

### Field validation

Use `MpForm.useValidation` to manage single-field validation and clearing outside a form instance.

<demo src="../example/demos/FormValidationDemo.en-US.tsx"></demo>

### Save drafts and reset initial values

Verify coordination between unconfirmed popup drafts and resetting initial form values.

<demo src="../example/demos/ResetEditors.en-US.tsx"></demo>

### Field descriptions across Shadow DOM

Verify accessible error associations for deferred sliders inside Shadow DOM.

<demo src="../example/demos/ShadowEditorDescription.en-US.tsx"></demo>

### Choice descriptions across Shadow DOM

Verify accessible error associations for choice controls inside Shadow DOM.

<demo src="../example/demos/ShadowChoiceDescription.en-US.tsx"></demo>

### Select search feedback across Shadow DOM

Verify `Select` search feedback and error associations inside Shadow DOM.

<demo src="../example/demos/ShadowSelectDescription.en-US.tsx"></demo>

### Mention feedback across Shadow DOM

Verify `Mention` input feedback and error associations inside Shadow DOM.

<demo src="../example/demos/ShadowMentionDescription.en-US.tsx"></demo>

### Cascader feedback across Shadow DOM

In direct mode the field carries the validation message; in popup mode the dialog carries it while the search input keeps its own purpose.

<demo src="../example/demos/ShadowCascaderDescription.en-US.tsx"></demo>

### Edit-mode inheritance

Switch the form's presentation so the first field inherits it while the second explicitly uses direct editing.

<demo src="../example/demos/FormDeferredInheritance.en-US.tsx"></demo>

### Async submission ownership

Update validation rules while an async check is pending so the old submission is invalidated and a retry uses the new rules.

<demo src="../example/demos/AsyncSubmission.en-US.tsx"></demo>

### Validation after revealing a field

Demonstrates validation state recovery after hiding and revealing a field.

<demo src="../example/demos/ActivityValidation.en-US.tsx"></demo>

### Retry a field validation

Demonstrates editing a field after failed validation and retrying validation.

<demo src="../example/demos/RetryFieldValidation.en-US.tsx"></demo>
