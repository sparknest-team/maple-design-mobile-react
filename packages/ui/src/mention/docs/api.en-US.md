## API

Import `Mention`, `MentionProps`, and `MentionInstance` from `@maple-design/ui-react/mention`. The stylesheet is `@maple-design/ui-react/mention/style`.

Disabling an ancestor native `fieldset` dismisses suggestions and cancels queued or in-flight candidate requests in both `direct` and `popup` editing (entered text remains intact in direct editing); calling `refresh()` while disabled skips the request, and controls inside the first `legend` remain interactive. Pressing `Escape` dismisses suggestions while preserving the edited text, and keyboard or pointer activation can only commit a suggestion belonging to the active query. Inside the `"popup"` editor, suggestions render below the field and you can confirm the draft while suggestions are open; after cancelling the popup editor, queued text edits cannot update the draft or trigger searches, and trailing key or pointer events cannot select stale candidates.

### Mention Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled complete mention text. | `string \| null` | - |
| `defaultValue` | Initial uncontrolled mention text. | `string` | `""` |
| `type` | Underlying control element type (`"input"` single-line or `"textarea"` multiline). | `"input" \| "textarea"` | `"input"` |
| `prefix` | Trigger prefix string or array of trigger prefixes. | `string \| string[]` | `"@"` |
| `split` | Delimiter string inserted around mentions. | `string` | `" "` |
| `atomic` | Inserts and edits mentions as indivisible atomic tokens. | `boolean` | `false` |
| `fallbackOption` | Resolves a fallback display label by token ID when `atomic` is enabled and no matching option label is available. | `(value: MentionTokenValue) => { label?: string } \| null \| undefined` | - |
| `options` | Static candidate array or an async/sync loader receiving `(query, { signal })`. | `readonly OptionEntry[] \| MentionOptionsLoader` | - |
| `minSearchLength` | Minimum query length after `prefix` required before searching (non-negative integer). | `number` | `0` |
| `searchDelay` | Debounce delay in milliseconds for candidate queries (finite non-negative number). | `number` | `0` |
| `autoCommitSingle` | Automatically inserts a single enabled result when the caret remains at the active query. | `boolean` | `false` |
| `editMode` | `"direct"` inline editing or `"popup"` deferred modal editing. | `"direct" \| "popup"` | `"direct"` |
| `open` | Controlled visibility of the deferred popup editor. | `boolean` | - |
| `defaultOpen` | Initial visibility of the deferred popup editor in uncontrolled mode. | `boolean` | `false` |
| `openTriggerTarget` | Target area that opens the popup editor. | `"field" \| "icon"` | `"field"` |
| `popupContainer` | Portal mount container for popups. | `string \| HTMLElement \| false` | - |
| `beforeCommit` | Deferred edit guard returning a boolean or Promise, or calling `done`; use `context.signal` to cancel async work. | `CommitGuard<string \| null>` | - |
| `clearable` | Enables the clear button. | `boolean` | `false` |
| `emptyValue` | Value written when clearing. | `string \| null \| (() => string \| null)` | - |
| `emptyValues` | Values treated as empty. | `readonly unknown[]` | - |
| `disabled` | Disables interaction. | `boolean` | - |
| `size` | Field size; inherits `InputGroup` or form size when omitted. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Field surface variant; inherits `InputGroup` when omitted and falls back to `'outline'`. | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | Makes the field read-only. | `boolean` | - |
| `readPretty` | Switches to read-pretty display mode. | `boolean` | - |
| `emptyText` | Fallback text displayed in `readPretty` mode when empty. | `string` | - |
| `loading` | Displays loading feedback. | `boolean` | `false` |
| `placeholder` | Placeholder text. | `string` | - |

### Mention Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderOption` | `(info: OptionInfo) => ReactNode` | Custom renderer for each candidate option row. |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | Custom renderer for `readPretty` presentation. |
| `leading` | `ReactNode` | Leading adornment rendered before the text control. |
| `suffix` | `ReactNode` | Trailing adornment rendered after the text control. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear button renderer; forward `scope.buttonProps`. |

### Mention Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | Fired when the mention text updates or clears. |
| `onChange` | `(value: string \| null) => void` | Fired when the mention text updates or clears. |
| `onSearch` | `(text: string, prefix: string) => void` | Fired when a mention query triggers, receiving the query string and matched `prefix`. |
| `onSelect` | `(value: string \| number) => void` | Fired with the selected candidate value when a mention is inserted. |
| `onLoadError` | `(error: unknown) => void` | Fired when a candidate loader fails; any exception thrown or rejected Promise returned by `onLoadError` itself is reported separately so candidate requests can still retry. |
| `onClear` | `(event: Event) => void` | Fired when the field is cleared. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | Fired on keydown. If `Enter` synchronously updates suggestions, it uses the latest record for the original candidate; if that candidate disappears or the highlight moves to a different candidate, press `Enter` again to select from the updated list. During IME composition, `Enter` keeps native composition behavior. |
| `onFocus` | `(event: FocusEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | Fired when the control receives focus. |
| `onBlur` | `(event: FocusEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | Fired when the control loses focus. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests to open or close. |

### Mention Methods

Access `MentionInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the control (requesting the deferred popup editor to open if collapsed). |
| `blur` | `() => void` | Blurs the active control. |
| `refresh` | `() => Promise<void>` | Reloads remote candidates for the most recent query (including after suggestions have closed). |

## Types

```ts
import {
  Mention,
  type MentionEmits,
  type MentionExpose,
  type MentionInstance,
  type MentionOptions,
  type MentionProps,
  type MentionSlots,
  type MentionTokenValue,
} from '@maple-design/ui-react'
```

```ts
export type MentionOptions = readonly SelectOption[] | OptionsLoader<SelectOption>
```

## CSS Variables

Mention uses the typography and spacing of Input or Textarea. Override the CSS variables of the input in use.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-mention-token-color` | `var(--mp-sys-color-content-brand)` | `color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-mention-token-color: var(--mp-sys-color-content-brand);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
