## API

Import `SafeArea`, `setSafeAreaInsets` and types `SafeAreaProps`, `SafeAreaInsets`, `SafeAreaEdge`, `SafeAreaInstance` from `@maple-design/ui-react/safe-area`, and load `@maple-design/ui-react/safe-area/style` for styles.

### SafeArea Props

Popups inherit safe-area variables from their actual mount container; use a local `popupContainer` to scope simulated insets to one region. In mobile HTML, include `viewport-fit=cover` in the viewport meta tag when the page should extend into areas exposed by `env(safe-area-inset-*)`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `edges` | Physical edges receiving safe-area padding; pass `[]` to provide inset CSS variables without adding padding on this element. | `readonly ('top' \| 'right' \| 'bottom' \| 'left')[]` | `['top', 'right', 'bottom', 'left']` |
| `insets` | Local overrides in finite nonnegative CSS pixels; omitted edges inherit or use the browser environment, while `0` explicitly clears avoidance on that edge. | `Partial<Record<'top' \| 'right' \| 'bottom' \| 'left', number>>` | - |
| `consume` | Resets consumed edges to zero for DOM descendants; set `false` to let nested regions apply the same insets independently. | `boolean` | `true` |
| `tag` | HTML tag name rendered for the wrapper element. | `string` | `'div'` |

### SafeArea Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered inside the safe-area wrapper. |

### SafeArea Static Methods

| Method | Signature | Description |
| --- | --- | --- |
| `SafeArea.setInsets` | `(insets: SafeAreaInsets \| null, target?: HTMLElement) => void` | Replaces overrides on `target` (defaults to `document.documentElement`); omitted edges are removed from `target`, `null` clears all overrides, and all values are validated before writing. Also exported as `setSafeAreaInsets`. |

### SafeArea Methods

`ref` (typed as `SafeAreaInstance`) points to the rendered wrapper `HTMLElement`.

## Types

```ts
import {
  safeAreaEdges,
  setSafeAreaInsets,
  SafeArea,
  type SafeAreaEdge,
  type SafeAreaInsets,
  type SafeAreaInstance,
  type SafeAreaProps,
} from '@maple-design/ui-react'
```

## CSS Variables

These are runtime-environment values, not Firefly brand-theme values. Use ThemeProvider for brands and SafeArea for app adaptation; neither clears the other.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-safe-area-bottom` | `env(safe-area-inset-bottom, 0px)` | `margin-bottom`, `padding-bottom` |
| `--mp-safe-area-left` | `env(safe-area-inset-left, 0px)` | `inset-inline-end`, `margin-left`, `padding-left`, `width` |
| `--mp-safe-area-right` | `env(safe-area-inset-right, 0px)` | `inset-inline-end`, `margin-right`, `padding-right`, `width` |
| `--mp-safe-area-top` | `env(safe-area-inset-top, 0px)` | `margin-top`, `padding-top` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-safe-area-bottom: env(safe-area-inset-bottom, 0px);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
