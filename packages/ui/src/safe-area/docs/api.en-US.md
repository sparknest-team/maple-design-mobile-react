## SafeArea API

Import `SafeArea`, `setSafeAreaInsets` and types `SafeAreaProps`, `SafeAreaInsets`, `SafeAreaEdge`, `SafeAreaInstance` from `@maple-design/ui-react/safe-area`, and load `@maple-design/ui-react/safe-area/style` for styles.

### Props

Popups inherit safe-area variables from their actual mount container; use a local `popupContainer` to scope simulated insets to one region. In mobile HTML, include `viewport-fit=cover` in the viewport meta tag when the page should extend into areas exposed by `env(safe-area-inset-*)`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `edges` | `readonly ('top' \| 'right' \| 'bottom' \| 'left')[]` | `['top', 'right', 'bottom', 'left']` | Physical edges receiving safe-area padding; pass `[]` to provide inset CSS variables without adding padding on this element. |
| `insets` | `Partial<Record<'top' \| 'right' \| 'bottom' \| 'left', number>>` | - | Local overrides in finite nonnegative CSS pixels; omitted edges inherit or use the browser environment, while `0` explicitly clears avoidance on that edge. |
| `consume` | `boolean` | `true` | Resets consumed edges to zero for DOM descendants; set `false` to let nested regions apply the same insets independently. |
| `tag` | `string` | `'div'` | HTML tag name rendered for the wrapper element. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered inside the safe-area wrapper. |

### Static Utility Methods

| Method | Signature | Description |
| --- | --- | --- |
| `SafeArea.setInsets` | `(insets: SafeAreaInsets \| null, target?: HTMLElement) => void` | Replaces overrides on `target` (defaults to `document.documentElement`); omitted edges are removed from `target`, `null` clears all overrides, and all values are validated before writing. Also exported as `setSafeAreaInsets`. |

### Ref

`ref` (typed as `SafeAreaInstance`) points to the rendered wrapper `HTMLElement`.
