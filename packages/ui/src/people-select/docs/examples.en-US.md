`options` accepts an array or a loader. Each component owns loading, cancellation and stale-result isolation. `fallbackOption` synchronously reads independent reactive display data; update that data after a business request to refresh the label and avatar. Avatars come from `avatar`. Optional phone/chat buttons provide consistent presentation while all actions remain application functions.

## Basic examples

### Single and multiple selection

Single selection uses `string | null`. Set `multiple` for an ordered `string[]`; omitted `defaultValue` and clearing default to `[]` in multiple mode. `emptyValue` may override clearing (including `null`). Each selected person retains its name across remote searches. Use `fallbackOption(id)` for missing identities; `label` is a single-selection fallback.

<demo src="../example/demos/Multiple.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

## Async data

### Load candidates through options

Pass a typed loader to `options={loadPeople}`. This example simulates a request without a backend; type Alice or Bob to search. Loading is managed by the component.

<demo src="../example/demos/OptionsLoader.en-US.tsx"></demo>

### Search in a bottom popup

Type "Test" in the bottom popup to load 20 sample people. With the keyboard open, swipe up from an option label to scroll the list, then tap once to select a person.

<demo src="../example/demos/PopupSearch.en-US.tsx"></demo>

## Business composition

### Complete example

<demo src="../example/demos/InjectedServices.en-US.tsx"></demo>
