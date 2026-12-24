Free-text input with suggestions. Both libraries independently maintain the same component, props, Menu and styles. Local Input/Form integration supplies hover versus touch behavior; no shared runtime or platform configuration.

Opening and filtering are independent: shouldOpen controls opening, filterOption filters candidates. Empty results, disabled and readOnly keep the menu closed. No list/picker presentation is provided.

## Basic examples

### Input and selection

<demo src="../example/demos/AutoCompleteDemo.en-US.tsx"></demo>

### Custom text submission

Choose a suggestion to commit immediately, or confirm custom text.

<demo src="../example/demos/CustomDraft.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical. Change the other settings to inspect combinations; input specimens share one model.

<details>
<summary>Configuration details and limits</summary>

#### Appearance combinations

Use this example for suggestions while allowing free text. Adjust variant, size and compare the component with the same data. Keep the content unchanged while comparing the available settings.

</details>

<demo src="../example/demos/AppearanceComparison.en-US.tsx"></demo>

## Matching and suggestions

### Opening and filtering

Clearing does not emit search or reopen candidates, including when focus returns from a keyboard-focused clear button to the input. The parent controls the value: each rejected clear or selection still emits a change proposal; an accepted candidate selection notifies Form once.

The editor and suggestion popup inherit source dir, including in custom containers. Horizontal caret keys keep native editing behavior; vertical keys navigate candidates, Enter selects and Escape closes. Candidate updates preserve the native composition buffer until composition ends instead of repainting the previous model value.

<demo src="../example/demos/MatchingPolicy.en-US.tsx"></demo>

### Case sensitivity

`searchFields` is a readonly `('label' | 'value')[]`, defaulting to `['label']`. Multiple fields use OR matching, case-insensitive by default. `['value', 'label']` searches codes and names; `fieldNames` maps semantic fields to business fields. An empty array matches no items for a nonempty query. Values are compared as strings; object traversal, object values and pinyin matching require a custom callback. A custom callback takes precedence and decides case handling itself. Remote results use the existing protocol for disabling local filtering. Cascader retains path semantics and checks the configured fields on each path node.

<demo src="../example/demos/CaseSensitive.en-US.tsx"></demo>

### Group spacing

<demo src="../example/demos/GroupedSuggestionsFooter.en-US.tsx"></demo>

### Virtual list

<demo src="../example/demos/VirtualDevicePicker.en-US.tsx"></demo>

## Content and field customization

### Field names and slots

<demo src="../example/demos/CustomFields.en-US.tsx"></demo>

### Variants and colors

<demo src="../example/demos/FieldDecoration.en-US.tsx"></demo>

## Interaction and keyboard

### Interaction state comparison

Toggle disabled, read-only and error states, then interact with the same instance. Recovery controls remain outside the target; error appearance alone does not validate data.

<details>
<summary>Configuration details and limits</summary>

#### Interaction states

Use this example for suggestions while allowing free text. Adjust disabled, read-only, error feedback and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

</details>

Set `editMode` on the field, FormItem or Form, in that order of precedence. Confirm to save a draft or cancel to keep the original value.

`beforeCommit(payload, done, context)` can guard saving the editor. FormItem validates the candidate first; invalid candidates keep the editor open. `open / defaultOpen / onOpenChange` control the editor. `renderRead={({ value, text }) => ...}` customizes read content. See the unified field presentation examples in Form.

Asynchronous search should clear old candidates when requests start and accept only the latest response for the current query. Popup arrows/Enter operate current candidates; confirmation mode saves with the bottom button, while immediate single selection commits on choice. Failed validation in confirmation mode preserves drafts. Confirmation locks editing/closing; Form reset closes Popup and aborts submission. Closing/reset invalidates request ownership. See Form's unified field-presentation examples.

The candidate list shares group, selected and disabled styling with Select, and AutoComplete variables follow their Select counterparts by default. In direct mode the list opens below the input and updates while scrolling; `triggerProps` can change placement or enable automatic flipping. The field presentation owns the deferred editor while the internal input owns suggestions; each platform retains its public `editMode` values.

<demo src="../example/demos/FieldStates.en-US.tsx"></demo>

### Keyboard and accessibility

<demo src="../example/demos/KeyboardGuide.en-US.tsx"></demo>

Grouped option lists share Menu spacing: a 20px title line with 4px vertical padding (28px total), an extra 8px before subsequent groups, and no extra group gap before the first title. Labels align with option text; AutoComplete labels follow its option horizontal padding.

## Async data and configuration

### Async suggestions

<demo src="../example/demos/RemoteSuggestions.en-US.tsx"></demo>

### Typed passthrough configuration

`AutoCompleteTriggerOptions` is an opt-in configuration subset that excludes internally owned Trigger fields, consistent with Select and Cascader. The host `triggerProps` property intentionally retains `TriggerProps`, with internal state taking precedence. Candidate visibility follows focus/input and `shouldOpen`; public `open` / `defaultOpen` / `onOpenChange` belong to the deferred field editor. Top-level `popupContainer` wins when defined, including `false`; otherwise the nested container applies.

<demo src="../example/demos/SuggestionPlacement.en-US.tsx"></demo>
