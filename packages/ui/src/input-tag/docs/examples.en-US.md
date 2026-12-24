Editable tag values with controlled array models. FormItem error messages are associated with the input alongside any existing `aria-describedby`.

Tags wrap automatically and scroll inside the input after three rows. Candidates appear only for a non-empty query that meets `minSearchLength`; focusing an empty input does not open the panel, and no dropdown arrow is shown by default.

## Basic examples

### Basic usage

<demo src="../example/demos/InputTagBasic.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

### Tag input size and state

Compare sizes and disabled, read-only or error appearance while keeping the empty-value protocol separate.

Tags follow reading order while their source array stays unchanged. With empty input, Backspace removes the last closable value; Enter adds a tag. Composition does not submit or delete tags.

<demo src="../example/demos/InputTagAppearanceStates.en-US.tsx"></demo>

## Content and presentation

### Max

- `defaultValue`: Default value (uncontrolled state)
- `placeholder`: Placeholder
- `maxTagCount`: The maximum number of tags displayed, `0` means unlimited
- `clearable`: Whether to allow clear

Tag controls tag and close-button appearance. Disabled, read-only and nonclosable tags cannot be removed with the close button.

The accessible name of each close button combines the localized close action with the displayed tag label. For custom tag content that does not render plain text, the item label is used; set `tagProps.closeButtonAriaLabel` to provide the full name explicitly.

<demo src="../example/demos/InputTagMaxVisible.en-US.tsx"></demo>

## Data and options

### Search and select tags

<demo src="../example/demos/InputTagSearchCreate.en-US.tsx"></demo>

When `options` is supplied, typing or pasting searches only after `minSearchLength` is reached. Arrays filter locally by label; loaders receive the query and `{ signal }`, and remote results are not filtered again. Composition completes before searching; shortening the query or blurring cancels pending work. Enter selects a highlighted candidate, or creates the typed value when a completed search returns no candidates. Loading, failed searches, and disabled matches never create a tag. `autoCommitSingle` defaults to false and commits only the sole enabled result of the current search. Selected values are saved in the model. Resolve labels from current `options`, then `fallbackOption`, the instance cache, and finally the raw value. Use `options` or `fallbackOption` to restore labels after remounting.

Selected tags display their label by default. Use `formatLabel` to format the text and `renderLabel` for custom content. Custom rendering takes priority over formatting; neither changes search matching or the model. Read mode uses formatted text; use `renderRead` to customize read content.

### Customize selected content

<demo src="../example/demos/InputTagCustomLabel.en-US.tsx"></demo>

## Loading and waiting

### Controlled loading

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `loading` | Explicit business loading state | `boolean` | `false` |

Set `loading` explicitly to display feedback. Ordinary event return values do not drive loading. Before hooks retain their documented pending behavior.

<demo src="../example/demos/InputTagLoadingState.en-US.tsx"></demo>

### Paste a link and fetch its title

Paste a URL or type one and press Enter to simulate fetching its title. The input displays a loading state while waiting. The model contains only URLs; `fallbackOption` reads titles from application data. Submit displays the URL data without sending a request.

<demo src="../example/demos/LinkTitle.en-US.tsx"></demo>

### Field state and native input

Unset `disabled`, `readOnly` and `status` inherit from FormItem / Form. InputGroup supplies disabled, read-only, size and variant; explicit field values take precedence (`'default'` overrides inherited status). The standalone variant defaults to outline. Deferred editors follow the same state and discard their draft when disabled or read-only.

Native `id`, `name`, `aria-*`/`data-*` attributes, constraints and keyboard listeners belong to the actual input; `className` and `style` stay on the shell. The `name` submits the separate input draft, not the tag array. Controlled input drafts restore the accepted value. Composition publishes once and canceled sessions cannot publish later.

Manual loading supports `loadingMode="default"` (default) or `"line"` and keeps the input editable. The default clear control is a named native button. `renderClearIcon` receives `{ clear, buttonProps }` for a custom control. Clearing tags preserves the separate input draft and retains the value update and `onClear` notification order.

### Display labels for primitive values

Use `fallbackOption` to synchronously read application-managed display data. The model contains only URLs; clicking the button simulates labels arriving without changing the model.

<demo src="../example/demos/InputTagFallbackLabels.en-US.tsx"></demo>

### Restore saved values asynchronously

This example simulates saving the ID array in memory, remounts the component, then loads names asynchronously. IDs appear while loading; the synchronous `fallbackOption` resolves names when data arrives without changing the saved values. Applications own persistence and fetching display data by ID.

<demo src="../example/demos/AsyncFallbackRestore.en-US.tsx"></demo>
