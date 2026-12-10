## FieldDecorator API

Import `FieldDecorator` and its types from `@maple-design/ui-react/field-decorator`, and its stylesheet from `@maple-design/ui-react/field-decorator/style`.

`FieldDecorator` renders a border, floating hint label, loading indicator, and adornments around the control supplied as `children`, driven by field state passed from your control or form. Composite controls can manage their own accessible naming (for instance, `Date` uses the floating hint purely visually while its inner input carries the native accessible name and description). Use `--mp-field-*` CSS variables for shared shell styling, and apply caret styles directly on the native input control.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tag` | `"div" \| "span"` | `"div"` | HTML tag rendered for the outer shell element. |
| `title` | `string` | - | Native `title` tooltip attribute on the shell element. |
| `id` | `string` | - | Pass the same `id` to the inner native control so the visible floating label associates with it. |
| `placeholder` | `string` | - | Floating label or placeholder text. |
| `hint` | `boolean` | `false` | Enables the floating hint label. |
| `hintCenter` | `boolean` | `true` | Vertically centers the resting floating label; set to `false` for multiline controls. |
| `value` | `unknown` | - | Current field value used to float the label and toggle the clear button; `0` and `false` count as filled, while `[]`, `""`, and nullish values count as empty. |
| `focused` | `boolean` | `false` | Marks the shell as focused (floats the hint label). |
| `composing` | `boolean` | `false` | Marks active IME composition (keeps the hint label floated). |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Shell size from `xs` through `xl`. |
| `variant` | `"outline" \| "filled" \| "standard"` | `"outline"` | Shell surface and border variant. |
| `line` | `boolean` | `true` | Renders the border or underline indicator when `true`. |
| `disabled` | `boolean` | `false` | Applies disabled visual styling (set native `disabled` and ARIA descriptions on the inner control itself). |
| `readOnly` | `boolean` | `false` | Applies read-only visual styling. |
| `error` | `boolean` | `false` | Applies error visual styling. |
| `clearable` | `boolean` | `false` | Displays a clear button when the field is editable and non-empty. |
| `loading` | `boolean` | `false` | Displays busy feedback on the shell without altering the control's disabled state. |
| `loadingMode` | `"default" \| "line"` | `"default"` | Loading indicator style (`"default"` inline icon or `"line"` bottom progress line). |
| `textColor` | `string` | - | Custom shell text color. |
| `focusColor` | `string` | - | Custom border/underline color while focused. |
| `blurColor` | `string` | - | Custom border/underline color while unfocused. |
| `cursor` | `CSSProperties["cursor"]` | - | Custom CSS cursor on the shell wrapper. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Inner native or composite control wrapped by the shell. |
| `prefix` | `ReactNode` | Leading adornment rendered before the control. |
| `suffix` | `ReactNode` | Trailing adornment rendered after the control. |
| `loadingIcon` | `ReactNode` | Custom inline loading indicator when `loadingMode="default"`. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear button renderer; spread `scope.buttonProps` to preserve accessible naming, focus retention, and click handling. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClear` | `(event: SyntheticEvent<HTMLButtonElement>) => void` | Fired when the clear button is activated so the owner can clear the value. |

### Ref

`ref` (`FieldDecoratorInstance`) forwards to the wrapper `HTMLElement` (`HTMLDivElement` or `HTMLSpanElement`).
