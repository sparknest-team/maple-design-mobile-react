## Rate API

Import `Rate`, `RateProps` and `RateInstance` from `@maple-design/ui-react/rate`. The stylesheet is `@maple-design/ui-react/rate/style`. Name the rating control with `ariaLabel` or native `aria-label`.

### Props

During consecutive interactions, uncontrolled mode builds on the latest local score while controlled mode uses the score accepted by the owner. In deferred popup editing (`editMode="popup"`), confirming publishes the draft score, and cancelling discards queued click and keyboard events.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| null` | `undefined` | Controlled rating score. |
| `defaultValue` | `number` | `0` | Initial score in uncontrolled mode. |
| `count` | `number \| string` | `5` | Total number of rating items. |
| `allowHalf` | `boolean` | `false` | Enables `0.5` half-step selection. |
| `grading` | `boolean` | `false` | Enables the five-level expression grading mode. |
| `clearable` | `boolean` | `false` | Allows clearing by re-selecting the current score (or clearing inside the popup editor). |
| `emptyValue` | `number \| null \| (() => number \| null)` | `undefined` | Value or factory published when cleared. |
| `emptyValues` | `readonly unknown[]` | - | Custom values treated as empty. |
| `disabled` | `boolean` | `undefined` | Disables rating interaction. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `readOnly` | `boolean` | `undefined` | Displays the score as read-only without allowing edits. |
| `ariaLabel` | `string` | - | Accessible label for the rating control. |
| `color` | `string \| Record<string, string>` | - | Active icon color or threshold-to-color map. |
| `emptyColor` | `string` | - | Color applied to inactive empty icons. |
| `disabledColor` | `string` | - | Active icon color when disabled. |
| `size` | `number \| string` | - | Size of each rating icon. |
| `gap` | `number \| string` | - | Spacing between adjacent rating items. |
| `ripple` | `boolean` | `true` | Enables press ripple feedback on rating items. |
| `editMode` | `'direct' \| 'popup'` | `'direct'` | Direct inline or deferred popup draft editing. |
| `open` | `boolean` | `undefined` | Controlled visibility of the deferred popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial visibility of the deferred popup editor. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mount target for the deferred popup editor. |
| `beforeCommit` | `FormBeforeFieldCommit` | - | Async guard executed before confirming a deferred edit; return a boolean or Promise, or call `done`, and observe `context.signal` for cancellation. |
| `readPretty` | `boolean` | `undefined` | Enables read-pretty presentation. |
| `emptyText` | `string` | - | Empty placeholder text in read-pretty mode. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `icon` | `string \| ComponentType` | Registered icon name or component for filled items. |
| `halfIcon` | `string \| ComponentType` | Registered icon name or component for half-filled items. |
| `emptyIcon` | `string \| ComponentType` | Registered icon name or component for empty items. |
| `character` | `(state: { index: number; value: number; active: boolean }) => ReactNode` | Customizes each rating character from its index, current score and active state. |
| `renderRead` | `(value: number \| null, text: string) => ReactNode` | Customizes the `readPretty` presentation. |

### Event Callbacks

When the score changes, `onValueChange` runs before `onChange`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: number \| null) => void` | First callback fired when the rating value updates. |
| `onChange` | `(value: number \| null) => void` | Fired after `onValueChange` when the rating value commits. |
| `onHoverChange` | `(value: number \| null) => void` | Reports the pointer preview score during hover (or `0` when leaving). |
| `onOpenChange` | `(open: boolean) => void` | Fired when the deferred popup editor requests a visibility change. |

### Instance Methods

`ref` exposes `RateInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the rating control or active deferred popup editor. |
| `blur` | `() => void` | Blurs the rating control or active deferred popup editor. |
