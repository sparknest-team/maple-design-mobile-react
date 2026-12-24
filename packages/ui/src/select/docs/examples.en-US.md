In multiple mode, the direct (inline) dropdown contains options only; the field owns selected values, removal and clearing. The popup editor retains the selected-items summary and clear action, and commits its draft on confirmation.

## Basic examples

### Basic usage

Open the options, select a value to close the menu, or clear it to choose again. This example demonstrates single selection only.

<demo src="../example/demos/BasicSelection.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical. Change the other settings to inspect combinations; input specimens share one model.

<details>
<summary>Configuration details and limits</summary>

#### Appearance combinations

Use this example for single selection from a known list. Adjust variant, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

</details>

Select inherits source `dir`. Standalone fields align to inline start; FormItem `contentAlign` still takes precedence when inherited. Explicit `left` / `right` alignment remains physical. Tags keep their array order and empty-search Backspace removes the last closable value. Dropdowns and picker panels retain source direction, including in a custom `popupContainer`.

<demo src="../example/demos/AppearanceStates.en-US.tsx"></demo>

### Form control size comparison

Compare Input, Button, Select, date/time fields and other single-line controls at the same size. Field variants share the height scale; Button uses `outline` here. DatePicker/TimePicker are panels; this example uses Date/Time fields. The example includes selected and clearable values, removable tags and long multiple selections. Select/Cascader keep the same size height with `tagNowrap`. Long tag text uses ellipsis while removal icons remain available; tags scroll horizontally while clear and arrow controls stay outside the scrolling area. Hover, focus or tap truncated tag text to read its full content; dismiss with an outside click or Escape without changing the selected value. Restore values after clearing to repeat the comparison. Multiline text and wrapping multiple selections can grow with content.

<demo src="../../field-decorator/example/demos/ControlSizes.en-US.tsx"></demo>

## Selection modes and options

### Multiple selection

<demo src="../example/demos/MultipleSelection.en-US.tsx"></demo>

### Single-selection confirmation

Applies only to overlay editing. Single selection commits and closes on choice by default; `true` keeps a draft until confirmation. Multiple selection defaults to confirmation. Submission still runs form validation and `beforeCommit`; rejection keeps the editor open.

<demo src="../example/demos/SelectSingleConfirmation.en-US.tsx"></demo>

### Identical labels, distinct values

Labels may repeat, but values must be unique. Removing the second selected tag removes only its value, in all three presentations.

<demo src="../example/demos/SelectDistinctValues.en-US.tsx"></demo>

### Labels and values

<demo src="../example/demos/SelectValueMapping.en-US.tsx"></demo>

### Group spacing

<demo src="../example/demos/SelectGroupSpacing.en-US.tsx"></demo>

### Option declarations and selection

Compare options supplied as data with child-option declarations (`Option` and `Optgroup`). Select or clear values and inspect the model, including disabled options and customized option content.

Single and multiple options both use `--mp-select-popup-option-padding-horizontal`. There is no implicit search-highlight DOM; custom option renderers style their own highlighted fragments.

<demo src="../example/demos/SelectChildOptions.en-US.tsx"></demo>

### Manage selected items

In a multi-select popup, tap the selected count in the footer to open a second popup. Remove items individually or use the clear icon at the bottom left when `clearable` is enabled. Locked items stay selected. Close the popup to keep editing the draft, or confirm to submit the field.

### Option data

<demo src="../example/demos/SelectOptionData.en-US.tsx"></demo>

### Field mapping

<demo src="../example/demos/SelectFieldNames.en-US.tsx"></demo>

## Search and filtering

### Search matching rules

Search the same option data with different case sensitivity, search fields and delays. Compare which labels match; data mapping and asynchronous request handling remain separate.

`searchFields` is a readonly `('label' | 'value')[]`, defaulting to `['label']`. Multiple fields use OR matching, case-insensitive by default. `['value', 'label']` searches codes and names; `fieldNames` maps semantic fields to business fields. An empty array matches no items for a nonempty query. Values are compared as strings; object traversal, object values and phonetic matching require a custom callback. A custom callback takes precedence and decides case handling itself. Remote results use `filterOption={false}` to disable local filtering. Cascader retains path semantics and checks the configured fields on each path node.

<demo src="../example/demos/SelectSearchMatching.en-US.tsx"></demo>

## Content and dropdown customization

### Custom icons

<demo src="../example/demos/SelectCustomIcons.en-US.tsx"></demo>

### Overlay presentations

Use `direct` (inline) for the standard field, `popup` for a bottom list, and `readPretty` for value-only content. See the combined Form demonstration for inheritance and confirmation.

<demo src="../example/demos/SelectPickerPopup.en-US.tsx"></demo>

<demo src="../example/demos/SelectListPopup.en-US.tsx"></demo>

### Presentation and commit rules

Direct mode commits immediately by default. Popup single selection commits on choice by default; multiple selection or an explicit `needConfirm` uses a draft. Confirm publishes it; cancel, overlay dismissal, Escape and presentation changes discard uncommitted edits. External `value` replacements win over drafts. Maple supports `direct` / `popup`.

### Selection and popup slots

Use the option's plain-text `label` for search, `renderOption` for list content, and `renderLabel` for the selected label. Group options with `{ isGroup: true, label, options }`.

Select and clear options to compare customized labels, option content and popup render props. The model remains the option value while the render props change its presentation.

<demo src="../example/demos/SelectPresentationSlots.en-US.tsx"></demo>

### Intro

Display and select content through the dropdown menu.

## Value model and linked fields

### Candidate highlighting and form data flow

Both fields start with `undefined`. Opening or highlighting a candidate does not call `onValueChange` or `onChange`. Direct (inline) selection commits on click or Enter. Popup selection edits a draft; Confirm publishes it, while cancel discards it. Each example shows the committed value, update count and actual event log (newest first).

<demo src="../example/demos/SelectSelectionDataFlow.en-US.tsx"></demo>

### Empty recognition and clear output

This example keeps an empty string as the valid All option and clears to `null`. Compare the selected All option with the cleared state in the model output. Deleting the search query does not remove the selected value. The additional fields show multiple selection clearing to `[]` and a factory explicitly producing `undefined`, each with its own model output.

<demo src="../example/demos/SelectEmptyValues.en-US.tsx"></demo>

### Clearing

<demo src="../example/demos/SelectClearIcons.en-US.tsx"></demo>

### Interaction state comparison

Toggle disabled, read-only and error states, then interact with the same instance. Recovery controls remain outside the target; error appearance alone does not validate data.

<details>
<summary>Configuration details and limits</summary>

#### Interaction states

Use this example for single selection from a known list. Adjust disabled, read-only, error feedback and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

</details>

<demo src="../example/demos/SelectFieldStates.en-US.tsx"></demo>

## Async data and search

### Loading

Toggle loading to compare the default indicator and bottom line. The selected value remains visible; selection and confirmation resume after loading.

<demo src="../example/demos/LoadingIndicator.en-US.tsx"></demo>

### Async device labels

<demo src="../example/demos/SelectAsyncDevices.en-US.tsx"></demo>

Use `editMode` to choose direct editing or a popup editor. Confirmation commits a draft; cancellation discards it.

### Shared asynchronous data source

Normal integration passes a loader directly to the `options` prop; the component owns asynchronous state. Sharing an externally managed request state is optional for advanced cases that reuse one result across several components. Existing array-based `options` remain supported.

<demo src="../example/demos/SelectSharedSource.en-US.tsx"></demo>

### Function prop: initialization and search

<demo src="../example/demos/SelectRequestOptions.en-US.tsx"></demo>

## Configuration and lifecycle

### Typed passthrough configuration

Use `SelectTriggerOptions` from `@maple-design/ui-react/select` for opt-in boundary checking. Published wide prop types and runtime precedence remain unchanged. Visibility, disabled state and owned updates belong to the host. Top-level `popupContainer` wins when defined (including `false`), otherwise the existing nested fallback applies. Select/Cascader keep nested overrides for existing presentation defaults, including `unmountOnClose`. Date/DateRange filter owned state, rules and listeners; their interaction/offset settings and mobile `unmountOnClose` are fixed by the renderer.

```ts
import type { SelectTriggerOptions } from '@maple-design/ui-react/select'
```

<demo src="../example/demos/SelectPlacementComparison.en-US.tsx"></demo>

### Interaction Scheduling Lifecycle

<demo src="../example/demos/SelectMenuLifecycle.en-US.tsx"></demo>

Grouped option lists share Menu spacing: a 20px title line with 4px vertical padding (28px total), an extra 8px before subsequent groups, and no extra group gap before the first title. Labels align with option text; AutoComplete labels follow its option horizontal padding.

### Thumb drag lifecycle

Each primary-button start owns a session: generation, track/thumb nodes, immutable axis/start and `thumb.ownerDocument.defaultView`. Register `mousemove` / `mouseup` / `contextmenu` / `blur` on that original window. Release the full set and dragging/mouseOffset on normal end, context cancellation, blur, effective geometry/direction change, deactivation or disposal.

Changing `direction` / `max` / `thumbSize` / `ratio` cancels the gesture; replacing `data` with equal primitive geometry does not. Parent measurement / `setOffset` still settles final position. Inactive/disposed retained start/track/`setOffset` are inert without `preventDefault`; nonprimary clicks do not drag/page. Active `setOffset` clamping, drag-time suppression and one-thumb track paging remain.

<demo src="../example/demos/SelectThumbLifecycle.en-US.tsx"></demo>

### Scrollbar consumer lifecycle

Previously saved scroll commands do not affect deactivated or unmounted instances. Reactivation measures the current content. Changing direction or thumb geometry ends an active drag; use the current instance after remounting.

Zero is a valid coordinate, including `scrollTo(0, 0)`; measurement resets thumbs at zero. Horizontal measurement uses horizontal rather than vertical ratio. Zero/invalid viewport yields finite nonnegative metrics and no scrollbar on that zero-sized axis. Existing 20px minimum thumb / 15px track strategy remains. Hidden/disabled-axis thumb delivery is inert, but disabling the bar does not forbid content/public native scrolling. Options are forwarded without JS animation. Public signatures and CSS variables are unchanged.

<demo src="../example/demos/SelectScrollbarLifecycle.en-US.tsx"></demo>

Active-option scrolling follows the latest keyboard navigation. Closing the menu or moving to another option cancels outdated scroll requests; reopening uses the current options.

### Copying and editing

Use `openTriggerTarget` to control pointer opening independently. In `icon` mode, clicking, focusing and typing do not automatically open the panel. `filterable` still controls editing or search. The suffix button, explicit keyboard commands and controlled `open` can open it.

<demo src="../example/demos/SelectOpenTarget.en-US.tsx"></demo>
