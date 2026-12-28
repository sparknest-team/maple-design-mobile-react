## API

Import `InputTag`, `InputTagProps`, and `InputTagInstance` from `@maple-design/ui-react/input-tag`. The stylesheet is `@maple-design/ui-react/input-tag/style`.

Disabling an ancestor native `fieldset` cancels queued and in-flight candidate searches and prevents selecting stale candidates. Rapid arrow-key navigation advances from the latest highlight while skipping disabled items, and dismissed candidates ignore trailing `Enter` or pointer events. In `"popup"` mode, keyboard navigation scrolls the candidate list automatically, selected tags can be confirmed even while candidates remain open, consecutive removals remove the specific clicked tag occurrences, and cancelling the editor discards queued input, paste, key, selection, removal, and clear actions.

### InputTag Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled tag model (strings, numbers, or tag objects; an array when `multiple` is `true`). | `InputTagValue` | - |
| `defaultValue` | Initial uncontrolled value (`[]` when `multiple` is `true`, otherwise `null`). | `InputTagValue` | `[]` / `null` |
| `multiple` | Stores an array of tags when `true`. | `boolean` | `true` |
| `inputValue` | Controlled query/entry text. | `string` | - |
| `defaultInputValue` | Initial uncontrolled query/entry text. | `string` | `""` |
| `retainInputValue` | Retains input text after tag creation and/or blur. | `boolean \| { create?: boolean; blur?: boolean }` | `false` |
| `uniqueValue` | Prevents duplicate tag values. | `boolean` | `false` |
| `maxTagCount` | Maximum number of directly visible tags (collapses display only). | `number` | - |
| `tagNowrap` | Keeps selected tags on a single non-wrapping line. | `boolean` | `false` |
| `options` | Static candidate options or an async loader receiving `(query, { signal })`. | `readonly InputTagOption[] \| TagOptionsLoader` | - |
| `minSearchLength` | Minimum query length required to trigger candidate search. | `number` | `1` |
| `searchDelay` | Debounce delay in milliseconds for candidate searches. | `number` | `250` |
| `autoCommitSingle` | Automatically commits when search yields a single enabled candidate. | `boolean` | `false` |
| `fieldNames` | Maps custom keys on candidate option objects. | `InputTagFieldNames` | - |
| `cachedOptions` | Cached option metadata used to resolve labels for values absent from `options`. | `ReadonlyMap<TagValue, InputTagData> \| readonly [TagValue, InputTagData][]` | - |
| `fallbackOption` | Fallback option builder for values missing from `options` and `cachedOptions`. | `(value: TagValue) => InputTagData` | - |
| `formatLabel` | Formats plain-text labels from resolved `InputTagData`. | `(data: InputTagData) => string` | - |
| `clearable` | Enables the clear button. | `boolean` | `false` |
| `emptyValue` | Value written when clearing (accepts a factory function). | `InputTagValue \| (() => InputTagValue)` | - |
| `emptyValues` | Values treated as empty. | `readonly unknown[]` | `[null, undefined, ""]` |
| `editMode` | `"direct"` edits in place; `"popup"` edits a draft in a popup and commits on confirmation. | `"direct" \| "popup"` | `"direct"` |
| `open` | Controlled visibility of the popup editor. | `boolean` | - |
| `defaultOpen` | Initial visibility of the popup editor in uncontrolled mode. | `boolean` | `false` |
| `popupContainer` | Portal mount container for the popup editor. | `string \| HTMLElement \| false` | - |
| `beforeCommit` | Deferred commit guard receiving `{ value, previousValue }`, `done`, and `{ signal, event }`. | `CommitGuard<InputTagValue>` | - |
| `readPretty` | Switches to read-pretty presentation. | `boolean` | - |
| `emptyText` | Fallback text displayed in `readPretty` mode when empty. | `string` | `"-"` |
| `disabled` | Disables the field. | `boolean` | - |
| `readOnly` | Makes the field read-only. | `boolean` | - |
| `size` | Field size. | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `variant` | Visual field variant. | `"filled" \| "outline" \| "standard"` | `"standard"` |
| `hint` | Enables floating hint presentation. | `boolean` | `true` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | Displays loading feedback. | `boolean` | `false` |

### InputTag Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderLabel` | `(data: InputTagData) => ReactNode` | Custom renderer for each selected tag pill. |
| `renderRead` | `(scope: { value: InputTagValue; text: string }) => ReactNode` | Custom renderer for `readPretty` presentation. |
| `prefix` | `ReactNode` | Leading adornment inside the field. |
| `suffix` | `ReactNode` | Trailing adornment inside the field. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear button renderer; forward `scope.buttonProps`. |

### InputTag Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: InputTagValue) => void` | Fired when the committed tag value updates. |
| `onChange` | `(value: InputTagValue, event: Event) => void` | Fired when the committed tag value updates, along with the originating event. |
| `onInputValueChange` | `(text: string, event: Event) => void` | Fired when the entry/search input text changes. |
| `onPressEnter` | `(text: string, event: KeyboardEvent) => void` | Fired when `Enter` confirms entry text. |
| `onRemove` | `(value: TagValue \| undefined, event: Event) => void` | Fired when a tag is removed. |
| `onSelect` | `(value: TagValue, option: TagCandidate) => void` | Fired when a candidate option is selected. |
| `onSearch` | `(query: string) => void` | Fired when a debounced search query runs. |
| `onLoadError` | `(error: unknown) => void` | Fired when an async `options` loader fails. |
| `onClear` | `(event: Event) => void` | Fired when clearing; if the callback synchronously replaces the value, locks the field, or removes it, the pending clear is cancelled. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | Fired on keydown; if suggestions update under the same key, the latest record is used, and if the active item disappears, pressing `Enter` again selects from the updated suggestions. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests to open or close. |

### InputTag Methods

Access `InputTagInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the inner input, or requests opening the deferred popup editor when collapsed. |
| `blur` | `() => void` | Blurs the inner input. |
| `inputRef` | `readonly HTMLInputElement \| undefined` | Read-only getter returning the mounted native `<input>` element. |

## Types

```ts
import {
  InputTag,
  type InputTagCandidate,
  type InputTagData,
  type InputTagEmits,
  type InputTagExpose,
  type InputTagFieldNames,
  type InputTagInstance,
  type InputTagItem,
  type InputTagOption,
  type InputTagOptionGroup,
  type InputTagOptionsLoader,
  type InputTagProps,
  type InputTagSlots,
  type InputTagValue,
} from '@maple-design/ui-react'
```

```ts
export type InputTagItem = TagValue | InputTagData
export type InputTagValue = InputTagItem | InputTagItem[] | null
export type InputTagOption = InputTagItem | InputTagOptionGroup
```

### InputTagData

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Tag identifier value. | `string \| number` | - |
| `label` | Display text for the tag. | `string` | - |
| `closable` | Whether the tag can be removed. | `boolean` | `false` |
| `tagProps` | Extra props forwarded to the underlying `Tag`. | `TagProps` | - |

## InputTag wrapper and content responsibilities

`InputTag` delegates its `outline`, `filled`, and `standard` shell appearance to `FieldDecorator`'s `--mp-field-*` variables (`filled` default, hover, and focus backgrounds map to `fill-1`, `fill-2`, and `fill-3`), while `Form` / `FormItem` manages validation feedback.

`--mp-input-tag-*` variables control content density, default tag backgrounds, and disabled text, with disabled styling taking precedence over focus styling. Sizes `xs`, `sm`, `md`, `lg`, and `xl` are supported (`xl` uses `32px` tag height, `16px` input font size, and `4px` vertical padding).

The 33 legacy `--mp-input-tag-*` wrapper tokens without CSS consumers (`size-{xs,sm,md,lg}-height`, `color-text-error`, `color-placeholder`, `color-icon-clear`, `color-icon-clear-bg-hover`, `color-border-{default,error,disabled}` and their `-hover` / `-focus` variants, `color-bg-{default,error}` and their `-hover` / `-focus` variants, `color-bg-disabled` and `-hover`, `color-shadow-{default,error}-focus`, `size-shadow-{default,error}-focus`, `border-radius`, `border-width`, `size-icon-clear`, `size-icon-clear-hover`) have been removed without compatibility aliases. Customize field backgrounds with `--mp-field-variant-{variant}-background`, corners with `--mp-field-border-radius`, placeholders with `--mp-field-placeholder-text-color`, and clear icons with `--mp-field-clear-icon-color` and `--mp-field-clear-icon-size`. Prefer `size` for overall dimensions and `--mp-input-tag-*` variables for tag content.

Default text, disabled text, tag backgrounds, and focused tag backgrounds use the corresponding system semantic colors. Disabled state does not override explicit `tagProps.color` or `tagProps.status`; ensure readable contrast when supplying custom colors. Parent `disabled` and `readOnly` states take precedence over `tagProps.closable` and `checkable`, and tags that are `loading` or explicitly non-closable cannot be removed with `Backspace`.

### Editing and confirmation

Configure editing behavior via `editMode` (`'direct' | 'popup'`), which inherits with field > `FormItem` > `Form` precedence and defaults to `'direct'`. With `editMode="popup"`, activating the field trigger (or pressing `Enter` / `F2`) opens an editor popup that maintains a single draft; clearing or editing tags inside the popup publishes changes through `onValueChange` / `onChange` only upon confirmation, while cancel, `Escape`, form reset, or enabling `readPretty` discards the draft and preserves the committed value.

`beforeCommit(payload, done, context)` can guard saving the popup editor; an enclosing `FormItem` validates the candidate value first and keeps the editor open when validation fails. Control popup visibility with `open`, `defaultOpen`, and `onOpenChange`, and customize read presentation with `renderRead={({ value, text }) => ...}`.

`readPretty` is an independent boolean prop alongside `readOnly` and `disabled`, inheriting from field to `FormItem` to `Form` (an explicit `false` overrides an ancestor `true`; default `false`). Reading mode renders read-only text without an editor.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-input-tag-default-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-input-tag-text-color-disabled` | `var(--mp-sys-color-content-disabled)` | `color` |
| `--mp-input-tag-padding-horizontal` | `4px` | `padding-inline-end`, `padding-inline-start` |
| `--mp-input-tag-size-lg-font-size` | `14px` | `font-size` |
| `--mp-input-tag-size-lg-padding-vertical` | `2px` | `padding-bottom`, `padding-top` |
| `--mp-input-tag-size-lg-tag-height` | `28px` | `line-height`, `max-height`, `min-height` |
| `--mp-input-tag-size-md-font-size` | `14px` | `font-size` |
| `--mp-input-tag-size-md-padding-vertical` | `2px` | `padding-bottom`, `padding-top` |
| `--mp-input-tag-size-md-tag-height` | `24px` | `line-height`, `max-height`, `min-height` |
| `--mp-input-tag-size-sm-font-size` | `14px` | `font-size` |
| `--mp-input-tag-size-sm-padding-vertical` | `2px` | `padding-bottom`, `padding-top` |
| `--mp-input-tag-size-sm-tag-height` | `20px` | `line-height`, `max-height`, `min-height` |
| `--mp-input-tag-size-xl-font-size` | `16px` | `font-size` |
| `--mp-input-tag-size-xl-padding-vertical` | `4px` | `padding-bottom`, `padding-top` |
| `--mp-input-tag-size-xl-tag-height` | `32px` | `line-height`, `max-height`, `min-height` |
| `--mp-input-tag-size-xs-font-size` | `12px` | `font-size` |
| `--mp-input-tag-size-xs-padding-vertical` | `0px` | `padding-bottom`, `padding-top` |
| `--mp-input-tag-size-xs-tag-height` | `20px` | `line-height`, `max-height`, `min-height` |
| `--mp-input-tag-tag-background-color` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-input-tag-tag-background-color-disabled` | `var(--mp-sys-color-state-hover)` | `background-color` |
| `--mp-input-tag-tag-background-color-focus` | `var(--mp-sys-color-state-hover)` | Component styling |
| `--mp-input-tag-tag-border-color` | `var(--mp-sys-color-fill-default)` | `border-color` |
| `--mp-input-tag-tag-border-color-disabled` | `var(--mp-sys-color-fill-default)` | `border-color` |
| `--mp-input-tag-tag-border-color-focus` | `var(--mp-sys-color-state-hover)` | Component styling |
| `--mp-input-tag-tag-font-size` | `12px` | `font-size` |
| `--mp-input-tag-tag-margin-right` | `4px` | `margin-inline-end` |
| `--mp-input-tag-tag-margin-vertical` | `2px` | `margin-bottom`, `margin-top`, `max-height` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-input-tag-default-text-color: var(--mp-sys-color-content-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
