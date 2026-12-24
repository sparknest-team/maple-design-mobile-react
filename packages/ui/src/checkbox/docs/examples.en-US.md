Standalone Checkbox `checked` is a boolean checked state, or an array of selected option values in array mode. The `value` prop identifies this option; it is not the checked state. CheckboxGroup `value` is the selected values array. `defaultChecked` and `defaultValue` initialize uncontrolled state only and do not write into the parent.

### Intro

Basic demos follow the site language without changing business values or selection. Group demos cover accepted/rejected updates, readonly state and asynchronous option labels; removing options does not clear the model. Use `direction="column"` on the outer Space and `orientation="vertical"` on the choice group itself.

A group of options for multiple choices.

## Basic examples

### Basic Usage

<demo src="../example/demos/CheckboxDemo.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

## Groups and layout

### Option declaration comparison

Compare child-component declarations with `options` data. Both use a group model; field mapping and asynchronous data are separate.

::: details Configuration details and limits

#### Options API

Setting child elements via the `options` prop.

:::

<demo src="../example/demos/GroupDeclarations.en-US.tsx"></demo>

### Group state and readonly

A defined `value` is controlled: rejected updates do not change the selection. `defaultValue` initializes uncontrolled state only. Only Group triggers `onValueChange -> onChange(value, event?)` and notifies FormItem once; children do not duplicate these notifications.

Group inherits `disabled`, `readOnly` and `status` from the form when omitted. An explicit value (such as `false` or `'default'`) overrides the form; children cannot bypass a locked group.

<demo src="../example/demos/GroupState.en-US.tsx"></demo>

### Vertical Direction

Checkbox labels and groups follow source `dir` without reversing value arrays. Space keeps its toggle meaning; disabled and readonly behavior remains effective. Changing direction does not select or clear options.

<demo src="../example/demos/VerticalLayout.en-US.tsx"></demo>

## Options and value model

### Standalone values and methods

Checkbox boolean models emit booleans. Array models add/remove the option value without mutating the input array. `indeterminate` is presentation-only and must be derived by the application.

Use `defaultChecked` only to initialize uncontrolled state. Rejected controlled proposals preserve the current selection. The callback order is `onValueChange -> onChange(value, event?)`; imperative calls have no native event.

Methods are `toggle(checked?: boolean)`, `focus(options?)` and `blur()`. Disabled controls cannot select or focus; readonly controls can focus but cannot change value. Enter on keydown and Space on keyup activate only the local control. Repeated Enter is ignored; blur/deactivation cancels pending Space activation.

<demo src="../example/demos/ControlValue.en-US.tsx"></demo>

### Option data and labels

Accepts primitive options or objects. `fieldNames` maps `label/value/disabled/readonly/indeterminate`; read-only options remain focusable but cannot change the value. Checkbox indeterminate is presentation only.

`renderLabel` receives `{ data, checked }` and takes precedence over a label render function `(data, checked) => ReactNode`. Data is normalized and retains business fields; source objects are not mutated. Missing labels fall back to the value's text.

Providing `options` replaces default `children`, including `[]`; omit it to use `children`. Values must be strings, finite numbers or booleans; missing/invalid values and duplicate values of the same type are skipped (first occurrence wins). `false`, `0`, `''` and `'0'` remain distinct. Option changes never rewrite the model.

CheckboxGroup uses `(string | number | boolean)[]`; `max` is a number (use `max={2}`).

<demo src="../example/demos/OptionData.en-US.tsx"></demo>

### Custom Fields

Customize the format of the data in `options` through the `fieldNames` prop.

<demo src="../example/demos/MappedFields.en-US.tsx"></demo>

### Set State Value

<demo src="../example/demos/ValueBinding.en-US.tsx"></demo>

## Selection and bulk actions

### Maximum Number Of Checked

In a checkbox group, you can limit the maximum number of selections by setting `max`.

> For form validation of checkbox and checkbox group, please use the [FormItem component](/en-US/components/form/).

<demo src="../example/demos/MaxChecked.en-US.tsx"></demo>

### Indeterminate

<demo src="../example/demos/Indeterminate.en-US.tsx"></demo>

### Group bulk methods

Exposes `checkAll()` and `inverseAll()`, returning a detached array. They operate on mounted, editable children only and preserve selected disabled, read-only or unloaded values. A duplicate value is locked if any child with that value is locked.

`checkAll` preserves the existing model order and appends missing values in current DOM order; `inverseAll` removes editable selected values before adding previously unselected values. Both enforce `max` without pruning external over-limit values.

Controlled groups return proposals and require parent updates; rejected proposals are not saved. Disabled/read-only groups return a copy of the current value. Actual changes notify `onValueChange -> onChange(value, undefined) -> FormItem` once; no-op calls stay silent.

Reordering, mounting and unmounting are read accurately.

<demo src="../example/demos/GroupMethods.en-US.tsx"></demo>

### Interaction state comparison

Toggle disabled, read-only and error states, then interact with the same instance. Recovery controls remain outside the target; error appearance alone does not validate data.

::: details Configuration details and limits

#### Interaction states

Use this example for agreement and independent checks. Adjust disabled, read-only, error feedback and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

:::

Set `editMode` on the field, FormItem or Form, in that order of precedence. The default is `direct`. Confirm to save a draft or cancel to keep the original value.

`beforeCommit(payload, done, context)` can guard saving the editor. FormItem validates the candidate first; invalid candidates keep the editor open. `open / defaultOpen / onOpenChange` control the editor. `renderRead` customizes read content. See the unified field presentation examples in Form.

`emptyValue` accepts explicit `null` (or `() => null`). Clearing publishes `null` unchanged; omitted values preserve the existing default. Editors render `null` as blank without converting ordinary empty-string input to `null`. In popup editing, clearing changes the draft; confirm commits it and cancel preserves the original model.

The `options` prop accepts an array or `(query, { signal }) => array/Promise`. The component manages loading, cancellation and stale-result isolation; failures trigger `onLoadError`. Single/multiple groups initialize with an empty-string query, searchable fields reload when the query changes, and root loading for tree fields remains independent of existing child loading.

Public `focus/blur` methods are callable from initial mount. Focus opens an editable deferred editor and targets it after readiness; disabled, readonly, or reading fields do not open. Blur only blurs the current target without reopening. Stored methods never bind an old editor; closure, mode changes, deactivation, or unmount cancel queued calls.

CheckboxGroup `checkAll/inverseAll` change values only through an active editor. When a deferred editor is closed, deactivated, or unmounted, calls return an independent array copy of the current business value without opening the editor or publishing model changes.

<demo src="../example/demos/InteractionStates.en-US.tsx"></demo>

## Control and slot customization

### Native controls and appearance

Tab focuses, Space/Enter toggles. A readonly control stays focusable; a disabled control is not focusable. The native input exposes the mixed state through its `indeterminate` property after hydration; the component manages the native checked state and ignores a supplied `aria-checked`. The server-rendered first view cannot guarantee that assistive technologies receive the mixed state. A label click triggers one activation. Use `aria-label` when no visible label is supplied; `name` is forwarded to native inputs and inherited from the group.

The `iconSize` prop is a pixel number or CSS length string, not a `ComponentSize` preset. The default control size is 14px in Cedar and 24px in Maple. Instance colors apply to ordinary states; error and disabled colors take precedence. `renderCheckbox` overrides the whole visual control (including the group's `renderCheckbox`), while `checkedIcon`, `uncheckedIcon` and `indeterminateIcon` replace only each icon. These props are decorative: do not put independent focusable controls inside them.

<demo src="../example/demos/NativeControls.en-US.tsx"></demo>

### Modify The Icon And Color

<demo src="../example/demos/HeartIcon.en-US.tsx"></demo>

### Custom control slot

Replace the appearance while retaining the same value model and keyboard interaction.

<demo src="../example/demos/CustomIcons.en-US.tsx"></demo>

## Async options

### Asynchronous options

Enable manual responses to create local waiting tasks and resolve the oldest or newest load in either order. The demo loader uses a version guard: obsolete responses cannot finish a newer load, clear selections, release a `max={2}` slot, or increment user changes. Removing options invalidates in-flight results; a fresh load reflects the retained model. Deactivation or unmount settles waiting jobs and cancels timers. This is demo business logic, not automatic network-race handling by the component; no external service is used.

Loading/removing options or updating the external value never emits reverse updates. Selected values absent from the current options are retained. This demo simulates a request with an 800ms local delay; removing options while loading cancels the pending result so stale options do not reappear. The selected `remote` value occupies one slot; selecting Device A reaches `max={2}` and disables Device B. Deselecting either item frees a slot. External over-limit values are not truncated.

Use Space or Enter on existing options while waiting. Reloading the same values preserves keyboard focus and the latest selection. Keep the loading-status node stable to avoid remounting the group; deselecting an item still frees a slot for another choice.

<demo src="../example/demos/AsyncSelection.en-US.tsx"></demo>
