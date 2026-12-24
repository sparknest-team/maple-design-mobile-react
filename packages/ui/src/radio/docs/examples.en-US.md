Basic demos follow the site language without changing business values or selection. Group demos cover accepted/rejected updates, readonly state and asynchronous option labels; removing options does not clear the model. Use `direction="column"` on the outer Space and `orientation="vertical"` on the choice group itself.

Single selection among multiple options.

## Basic examples

### Basic Usage

<demo src="../example/demos/RadioDemo.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

### Disabled

<demo src="../example/demos/Disabled.en-US.tsx"></demo>

### Readonly

<demo src="../example/demos/ReadOnly.en-US.tsx"></demo>

## Groups and layout

### Radio group declarations

Compare child and `options` declarations, then select items to inspect the group model.

::: details Configuration details and limits

#### Options API

Setting child elements via the `options` prop.

:::

<demo src="../example/demos/GroupDeclarations.en-US.tsx"></demo>

### Vertical Direction

Radio groups inherit source `dir`. Horizontal keys follow visible direction in RTL and skip disabled options; vertical keys and Home/End keep logical order. Radio and button variants retain one Tab entry. Changing direction does not change the selected value.

> For form validation of radio and radio group, please use the [FormItem component](/en-US/components/form/).

<demo src="../example/demos/VerticalLayout.en-US.tsx"></demo>

### Group state and readonly

A defined `value` is controlled: rejected updates do not change the selection. `defaultValue` initializes uncontrolled state only. Only Group triggers `onValueChange -> onChange(value, event?)` and notifies FormItem once; children do not duplicate these notifications.

Native checked values, ARIA state and selection styles stay synchronized with the model. A rejected group selection restores both the previous and clicked inputs; label, Enter and Space activation each propose one update.

Group inherits `disabled`, `readOnly` and `status` from the form when omitted. An explicit value (such as `false` or `'default'`) overrides the form; children cannot bypass a locked group.

<demo src="../example/demos/GroupState.en-US.tsx"></demo>

### Segment sizes

Supports `variant="capsule"`, `variant="enclosed"`, and `variant="outline"`. RadioGroup supports `xs / sm / md / lg / xl`; size scales segment height, font size, padding, and proportional minimum width, not circular icons. Unset size inherits the form/global setting and finally defaults to `md`. The group variant takes precedence over its children.

<demo src="../example/demos/ButtonSizes.en-US.tsx"></demo>

## Options and value model

### Standalone values and methods

Radio accepts `string`, `number`, `boolean` or `null`; `null` means unselected. Selecting an already selected radio does not deselect it; the parent can clear it with `null`.

Use `defaultValue` only to initialize uncontrolled state. Rejected controlled proposals preserve the current selection. The callback order is `onValueChange -> onChange(value, event?)`; imperative calls have no native event.

Methods are `select()`, `focus(options?)` and `blur()`. Disabled controls cannot select or focus; readonly controls can focus but cannot change value. Enter on keydown and Space on keyup activate only the local control. Repeated Enter is ignored; blur/deactivation cancels pending Space activation.

<demo src="../example/demos/ControlValue.en-US.tsx"></demo>

### Option data and labels

Accepts primitive options or objects. `fieldNames` maps `label/value/disabled/readonly/indeterminate`; read-only options remain focusable but cannot change the value. Checkbox indeterminate is presentation only.

`renderLabel` receives `{ data, checked }` and takes precedence over a label render function `(data, checked) => ReactNode`. Data is normalized and retains business fields; source objects are not mutated. Missing labels fall back to the value's text.

Providing `options` replaces default `children`, including `[]`; omit it to use `children`. Values must be strings, finite numbers or booleans; missing/invalid values and duplicate values of the same type are skipped (first occurrence wins). `false`, `0`, `''` and `'0'` remain distinct. Option changes never rewrite the model.

RadioGroup defaults to `null` (no selection). Set `value` to `null` to clear; `''` is a valid option, not an empty-state marker.

<demo src="../example/demos/OptionData.en-US.tsx"></demo>

### Custom Fields

Customize the format of the data in `options` through the `fieldNames` prop.

<demo src="../example/demos/MappedFields.en-US.tsx"></demo>

### Set State Value

<demo src="../example/demos/ValueBinding.en-US.tsx"></demo>

## Interaction and keyboard

### Interaction states

Use this example for mutually exclusive choices. Adjust disabled, read-only, error feedback and compare the component with the same data. The controls remain available to restore editing; error appearance alone does not run validation.

Set `editMode` on the field, FormItem or Form, in that order of precedence. The default is `direct`. Confirm to save a draft or cancel to keep the original value.

`beforeCommit(payload, done, context)` can guard saving the editor. FormItem validates the candidate first; invalid candidates keep the editor open. `open / defaultOpen / onOpenChange` control the editor. `renderRead` customizes read content. See the unified field presentation examples in Form.

`emptyValue` accepts explicit `null` (or `() => null`). Clearing publishes `null` unchanged; omitted values preserve the existing default. Editors render `null` as blank without converting ordinary empty-string input to `null`. In popup editing, clearing changes the draft; confirm commits it and cancel preserves the original model.

The `options` prop accepts an array or `(query, { signal }) => array/Promise`. The component manages loading, cancellation and stale-result isolation; failures trigger `onLoadError`. Single/multiple groups initialize with an empty-string query, searchable fields reload when the query changes, and root loading for tree fields remains independent of existing child loading.

Public `focus/blur` methods are callable from initial mount. Focus opens an editable deferred editor and targets it after readiness; disabled, readonly, or reading fields do not open. Blur only blurs the current target without reopening. Stored methods never bind an old editor; closure, mode changes, deactivation, or unmount cancel queued calls.

<demo src="../example/demos/InteractionStates.en-US.tsx"></demo>

### Keyboard navigation

Tab enters the selected item, or the first enabled item. Arrow keys cycle; Home / End move to the first / last enabled item. Readonly items receive focus without changing the value. Navigation is local to the group and does not intercept embedded buttons.

<demo src="../example/demos/KeyboardGroup.en-US.tsx"></demo>

## Control and content customization

### Native control and custom icons

Renders a native radio input. Use `name` on the group for native form submission; `aria-label` addresses the input. Managed `type`, `checked`, `disabled` and `tabIndex` are controlled by Radio. `checkedIcon` and `uncheckedIcon` replace only the icon; `renderRadio` replaces the complete visible content, so provide an accessible name.

<demo src="../example/demos/NativeControls.en-US.tsx"></demo>

### Modify Icon And Color

<demo src="../example/demos/HeartIcon.en-US.tsx"></demo>

## Async options

### Asynchronous options

Enable Manual responses to start local waiting tasks instead of the default timer. Load twice and resolve newest/oldest in either order: only the current request version may replace options or end loading. Removing options invalidates the outstanding version but preserves the selected business value; old tasks remain available to resolve manually. Applied/Ignored/Pending expose this behavior. Loading and responses do not count as user changes. Versioning and pending cleanup belong to this demo's business loader, not an automatic Radio network-race guarantee; no external service is called.

Loading/removing options or updating the external value never emits reverse updates. Selected values absent from the current options are retained. Selecting the current value again does not trigger `onChange`. `false`, zero and empty string retain their identity.

This demo simulates loading with an 800ms local delay. Set Device A or clear the selection while waiting: arriving options reflect the latest model without increasing the user-change count. Removing options while loading cancels the pending task so stale options do not reappear.

Arrow keys can still select existing options while loading. Reloading the same option values preserves focus. Keep the loading-status node stable to avoid remounting the group when the message changes; activating the current value again does not emit another change.

<demo src="../example/demos/AsyncSelection.en-US.tsx"></demo>
