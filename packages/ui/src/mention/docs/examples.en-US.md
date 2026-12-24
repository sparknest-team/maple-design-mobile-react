Text input with mention suggestions supplied by the application.

## Basic examples

### Basic usage

<demo src="../example/demos/PlainTeamMention.en-US.tsx"></demo>

### Atomic mentions and display fallback

With `atomic`, selected mentions are edited and deleted as units. The model stores identity as `@[encoded ID]`. Supply unresolved names synchronously through `fallbackOption`; the component does not request display data. Atomic values support strings, finite numbers and booleans with their types preserved; object values are unsupported. Literal `@[` and backslashes are escaped. `atomic` is off by default, so existing plain text is not automatically reinterpreted.

For example, string ID `shuai.meng` is stored as `@[shuai.meng]`; numeric `0` is `@[!n:0]`, distinct from string `@[0]`. A non-`@` prefix is encoded as well: a `##` mention of `topic` is `@[%23%23|topic]`. Labels resolve from current options, then `fallbackOption`, then the component's selected-item cache, and finally the original value. The per-instance cache is shared by editing and read-pretty presentations, and entries are removed when mentions are removed. Applications must still supply names for unresolved initial values and own data requests and persistent storage.

Local candidates are matched case-insensitively against both `value` and `label`. For example, typing `@xiaoming` or `@Alex` finds the same candidate; choosing it displays `@Alex` and stores `@[xiaoming]`. In atomic mode, when there are no candidates, Enter also creates a mention if `fallbackOption` returns an object for the typed ID. Unconfirmed text is not converted. Remote loaders receive the query and their results are not filtered again locally. During requests the field and suggestion dropdown show loading feedback; stale responses cannot replace the latest results.

<demo src="../example/demos/MentionDemo.en-US.tsx"></demo>

After confirming a mention, a space is added unless whitespace already follows; the space is part of the saved value. Mention text uses the primary brand foreground without a background.

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="../example/demos/Appearance.en-US.tsx"></demo>

## Data and options

### Filtering and async search

With a local array, type `@Al` or `@xiaoming` to match a name or ID. The async example passes the query to application code and shows loading in the dropdown. Quickly change `@xi` to `@lisi` to see only the latest result. It uses mock data; a real loader can pass `signal` to `fetch`.

<demo src="../example/demos/SearchMentionCandidates.en-US.tsx"></demo>

Disabled or read-only fields pause requests. Failed requests emit the original error through `onLoadError`. Stale requests cannot replace newer results. Calling `refresh()` retries the current query even with the editor closed.

### Async search and read-pretty display

Type `@xiaoming` and select Alex, then search for `@lisi`. The selected name remains visible in read-pretty mode and when returning to the editor; the model retains its ID. This example uses a mock request for candidates and `fallbackOption` for the initial ID.

<demo src="../example/demos/ReadAsyncMentions.en-US.tsx"></demo>

### Restore saved values asynchronously

This example simulates saving the model in memory, remounts the component, then loads names asynchronously. IDs appear while loading; the synchronous `fallbackOption` resolves names when data arrives without changing the saved value. Applications own persistence and fetching display data by ID.

<demo src="../example/demos/RestoreMentionLabels.en-US.tsx"></demo>

## Customization and slots

### Prefix

- `options`: Data for automatic completion
- `prefix`: Keywords that trigger auto-completion

<demo src="../example/demos/MentionWithPrefixes.en-US.tsx"></demo>

## Lifecycle and edge cases

### Mirror Lifecycle

<demo src="../example/demos/MentionMirrorLayout.en-US.tsx"></demo>

## Loading and waiting

### Controlled loading

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `loading` | Explicit business loading state | `boolean` | `false` |

Set `loading` explicitly to display feedback. Ordinary event return values do not drive loading. `beforeCommit` retains its documented pending behavior.

<demo src="../example/demos/MentionManualLoading.en-US.tsx"></demo>
