## API

Import `Paper`, `PaperProps` and `PaperInstance` from `@maple-design/ui-react/paper`, and load its stylesheet from `@maple-design/ui-react/paper/style`. `Paper` renders a surface around its children and forwards remaining native `div` attributes.

### Paper Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `bordered` | Adds a surface border independently of elevation shadow. | `boolean` | `false` |
| `elevation` | Shadow level: `false` disables elevation, `true` selects level `2`, and numeric values round and clamp to `0–24`. | `boolean \| number` | `false` |
| `width` | Surface width; nonnegative numbers and numeric strings use `px`, and CSS lengths or expressions are accepted. Inline `style` can override it. | `number \| string` | - |
| `height` | Surface height; nonnegative numbers and numeric strings use `px`, and CSS lengths or expressions are accepted. Inline `style` can override it. | `number \| string` | - |
| `radius` | Corner radius; nonnegative numbers and numeric strings use `px`, and CSS lengths or expressions are accepted. Takes precedence over `round`. | `number \| string` | - |
| `round` | Applies a `50%` border radius (circular when width and height match); explicit `radius` takes precedence. | `boolean` | `false` |
| `inline` | Switches the surface container to `inline-flex`. | `boolean` | `false` |
| `ripple` | Enables press ripple feedback without adding button semantics automatically. | `boolean` | `false` |

### Paper Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Surface content; place a native `<button>` inside when keyboard activation is required. |

### Paper Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Receives the React mouse event when the surface or its DOM descendants are clicked. |

### Paper Methods

`ref` (typed as `PaperInstance`) points to the root `HTMLDivElement`.

## Types

```ts
import {
  Paper,
  type PaperInstance,
  type PaperProps,
} from '@maple-design/ui-react'
```

## CSS Variables

Built-in themes can override backgrounds/radii. bordered=false reserves no border space; enabled borders use border-box and count within fixed dimensions. Background, border and shadow are independent.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-paper-background-color` | `var(--mp-sys-color-surface-default)` | `background` |
| `--mp-paper-border-color` | `var(--mp-sys-surface-card-border-color)` | `border` |
| `--mp-paper-border-radius` | `var(--mp-sys-surface-card-border-radius)` | `border-radius` |
| `--mp-paper-border-width` | `var(--mp-sys-surface-card-border-width)` | `border` |
| `--mp-paper-box-shadow` | `var(--mp-sys-surface-card-shadow)` | `box-shadow` |
| `--mp-paper-transition-duration` | `var(--mp-sys-motion-duration-slow)` | `transition` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-paper-background-color: var(--mp-sys-color-surface-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
