## Slider API

Import `Slider`, `SliderProps` and `SliderInstance` from `@maple-design/ui-react/slider`. The stylesheet is `@maple-design/ui-react/slider/style`.

### Props

Range thumbs never cross each other. When `disabled`, `readOnly`, `error` or `readPretty` is omitted, `Slider` inherits that state from an enclosing `Form`, and passing `false` explicitly overrides it. A disabled native `fieldset` removes thumbs from the tab order and ends any active drag at its last proposed value (controls inside the first `legend` follow the native HTML exception). In deferred popup editing (`editMode="popup"`), consecutive interactions in an open editor each build on the latest draft until confirmation publishes the value, while cancelling ends any active drag and discards queued pointer movements, steps and numeric edits.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| [number, number] \| [] \| null` | `undefined` | Controlled numeric value or `[min, max]` range tuple. |
| `defaultValue` | `number \| [number, number]` | `0` | Initial value or range tuple in uncontrolled mode. |
| `min` | `number \| string` | `0` | Lower bound of the slider range. |
| `max` | `number \| string` | `100` | Upper bound of the slider range. |
| `step` | `number \| string` | `1` | Stepping interval. |
| `range` | `boolean` | `false` | Enables dual-thumb range selection. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Track orientation. |
| `showTicks` | `boolean` | `false` | Renders step tick marks along the track. |
| `marks` | `Record<number, string>` | - | Custom labeled marks keyed by numeric position. |
| `showInput` | `boolean` | `false` | Displays companion number input fields that commit values. |
| `showTooltip` | `boolean \| 'always'` | `true` | Tooltip visibility: `true` shows on hover/focus/drag, `'always'` keeps visible, `false` hides tooltips. |
| `formatTooltip` | `(value: number) => string \| number` | - | Formats numeric values shown inside thumb tooltips. |
| `ariaLabel` | `string \| [string, string]` | - | Accessible thumb name (pass a two-string tuple in `range` mode to name each thumb individually; `aria-label` and `aria-describedby` are also supported). |
| `disabled` | `boolean` | `undefined` | Disables slider interaction. |
| `readOnly` | `boolean` | `undefined` | Makes the slider read-only. |
| `error` | `boolean` | `undefined` | Applies error styling. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `activeColor` | `string` | - | Fill color of the active track segment. |
| `trackColor` | `string` | - | Background color of the inactive track. |
| `thumbColor` | `string` | - | Color of the slider thumb(s). |
| `labelColor` | `string` | - | Tooltip background color. |
| `labelTextColor` | `string` | - | Tooltip text color. |
| `trackHeight` | `number \| string` | - | Track thickness. |
| `thumbSize` | `number \| string` | - | Thumb diameter / size. |
| `editMode` | `'direct' \| 'popup'` | `'direct'` | Direct inline or deferred popup draft editing mode. |
| `open` | `boolean` | `undefined` | Controlled visibility of the deferred popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial visibility of the deferred popup editor. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Mount target for the deferred popup editor. |
| `beforeCommit` | `BeforeFieldCommit` | - | Guard run before confirming a deferred edit; return a boolean or Promise, or call `done`, and observe `context.signal` for cancellation. |
| `clearable` | `boolean` | `false` | Enables the clear action in popup editing. |
| `emptyValue` | `SliderModelValue \| (() => SliderModelValue)` | `undefined` | Value or factory published when cleared. |
| `emptyValues` | `readonly unknown[]` | - | Custom values treated as empty. |
| `readPretty` | `boolean` | `undefined` | Enables read-pretty presentation. |
| `emptyText` | `string` | - | Empty placeholder text in read-pretty mode. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderButton` | `(scope: { currentValue: number; index: number }) => ReactNode` | Customizes thumb content for the zero-based thumb `index`. |
| `renderRead` | `(value: SliderModelValue, text: string) => ReactNode` | Customizes the `readPretty` view. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: SliderModelValue) => void` | First callback invoked with the updated model value. |
| `onChange` | `(value: SliderModelValue) => void` | Invoked when the slider value or range updates. |
| `onStart` | `() => void` | Invoked when a drag or pointer interaction begins. |
| `onEnd` | `(value: number \| [number, number]) => void` | Invoked when an interaction finishes, receiving the last value proposed by that interaction. |
| `onOpenChange` | `(open: boolean) => void` | Invoked when the deferred popup editor requests a visibility change. |

### Instance Methods

`ref` exposes `SliderInstance`.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focuses the thumb at the zero-based `index` (defaults to `0`), requesting to open the popup editor first when in popup mode. |
| `blur` | `() => void` | Blurs the active thumb or deferred popup editor. |
