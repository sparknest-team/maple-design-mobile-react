## API

Import `Button`, `ButtonGroup` (or `Button.Group`), and related types from `@maple-design/ui-react/button`. Import `@maple-design/ui-react/button/style` for styles.

### Button Props

Native ARIA attributes (`aria-label`, `aria-labelledby`, `aria-busy`) are forwarded to the root element. Provide an accessible label for icon-only buttons; internal `loading` automatically sets `aria-busy="true"`. Both `disabled` and `loading` block activation and strip the effective `href` when `component="a"`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `SemanticStatus` | `"default"` | Semantic status color; inherits from `ButtonGroup` when omitted, falling back to `"default"`. |
| `variant` | `"default" \| "standard" \| "text" \| "outline" \| "tonal"` | `"outline"` | Surface visual variant; inherits from `ButtonGroup` when omitted, falling back to `"outline"`. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Button size resolved from `Button`, `ButtonGroup`, then global config before falling back to `"md"`. |
| `component` | `"button" \| "a"` | `"button"` | Underlying HTML tag; use `component="a"` with `href` for navigation links. |
| `htmlType` | `"button" \| "submit" \| "reset"` | `"button"` | Native `type` attribute when `component="button"`. |
| `form` | `string` | - | Associates a submit button with an external `<form>` by ID. |
| `formAction` | `ButtonHTMLAttributes<HTMLButtonElement>["formAction"]` | - | Overrides the form action for this submitter (accepts a function in React 19). |
| `shape` | `"default" \| "rounded" \| "pill" \| "circle"` | `"default"` | Outer corner shape; inherits from `ButtonGroup` when omitted, falling back to `"default"`. |
| `block` | `boolean` | `false` | Expands the button to fill available inline width. |
| `disabled` | `boolean` | - | Blocks activation; inherits from `ButtonGroup` when omitted, while an explicit `false` overrides a disabled group. Native buttons also honor ancestor `fieldset` rules, including the first-`legend` exception. |
| `loading` | `boolean` | `false` | Displays busy feedback and blocks activation; loading state is owned by the caller. |
| `loadingMode` | `"default" \| "fill" \| "line"` | `"default"` | Loading presentation: `"default"` renders an inline spinner, `"fill"` covers the label visually while keeping its accessible name, and `"line"` shows a bottom progress line. |
| `loadingType` | `"circle" \| "wave" \| "cube" \| "rect" \| "disappear"` | `"circle"` | Spinner graphic style. |
| `loadingSize` | `"xs" \| "sm" \| "md" \| "lg" \| "xl" \| number` | - | Spinner size key or pixel value; defaults to matching the button size. |
| `loadingColor` | `string` | `"currentColor"` | Spinner or progress-line color (`"line"` mode reads only this color). |
| `stacked` | `boolean` | - | Places the icon above the label vertically (inherits from `ButtonGroup` when omitted). |
| `color` | `string` | - | Custom appearance base color (inherits from `ButtonGroup` when omitted). |
| `textColor` | `string` | - | Custom text color (inherits from `ButtonGroup` when omitted). |
| `elevation` | `boolean \| number` | `false` | Shadow elevation for the `"default"` variant (`true` selects level `1`; numbers are rounded and clamped to `0`–`24`). `ButtonGroup` manages the shadow for grouped buttons. |
| `ripple` | `boolean` | `true` | Enables touch/click ripple feedback. |
| `focusable` | `boolean` | `true` | Keeps the button in sequential `Tab` navigation when `true`. |
| `autofocus` | `boolean` | `false` | Requests initial focus on mount (native `autoFocus` is also supported). |

### Button Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `icon` | `ReactNode` | Leading (or stacked top) icon node. |
| `children` | `ReactNode` | Button label or custom inner content. |

### Button Event Callbacks

Native event handlers attach directly to the rendered `<button>` or `<a>` element.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Reports native activation; its return value does not toggle `loading`. If a returned Promise rejects, the error is reported via the button's browser window. Re-clicking the same button synchronously inside a capture or bubble listener triggers only a single activation and a single form submission. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Fired on keydown on the underlying element. |
| `onPointerDown` | `(event: PointerEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Fired on pointerdown on the underlying element. |
| `onTouchStart` | `(event: TouchEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Fired on touchstart on the underlying element. |
| `onFocus` | `(event: FocusEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Fired when the button receives focus. |
| `onBlur` | `(event: FocusEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Fired when the button loses focus. |

### Button Ref

`ref` (`ButtonInstance`) resolves to the native `HTMLButtonElement` or `HTMLAnchorElement`.

### ButtonGroup Props

`ButtonGroup` and `Button.Group` reference the same component. The root renders with `role="group"` by default; pass `aria-label` or `aria-labelledby` to name the group. Joined borders apply to directly adjacent button children, and explicit child props override group defaults.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `SemanticStatus` | `"default"` | Default semantic status inherited by child buttons. |
| `variant` | `"default" \| "standard" \| "text" \| "outline" \| "tonal"` | `"outline"` | Default visual variant inherited by child buttons. |
| `shape` | `"default" \| "rounded" \| "pill"` | `"default"` | Default outer corner shape inherited by child buttons. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | - | Default size inherited by child buttons (inherits global config when omitted). |
| `color` | `string` | - | Default base color inherited by child buttons. |
| `textColor` | `string` | - | Default text color inherited by child buttons. |
| `disabled` | `boolean` | `false` | Default disabled state inherited by child buttons. |
| `stacked` | `boolean` | `false` | Default stacked icon layout inherited by child buttons. |
| `vertical` | `boolean` | `false` | Arranges direct child buttons vertically instead of horizontally. |
| `elevation` | `boolean \| number` | `false` | Unified shadow elevation applied to the group for the enabled `"default"` variant. |

### ButtonGroup Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Grouped `Button` children. |

### ButtonGroup Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Receives click events bubbling up from grouped buttons along the React event tree. |

### ButtonGroup Ref

`ref` (`ButtonGroupInstance`) resolves to the native group `HTMLDivElement` augmented with a read-only `buttonGroupProvider` snapshot of effective group settings.
