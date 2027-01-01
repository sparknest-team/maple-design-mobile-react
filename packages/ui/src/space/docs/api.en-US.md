## API

Import `Space` along with `SpaceProps`, `SpaceSize` and `SpaceInstance` from `@maple-design/ui-react/space`, and load its stylesheet from `@maple-design/ui-react/space/style`.

### Space Props

Native reading direction (LTR / RTL) determines how a horizontal row (`direction="row"`) starts.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `size` | Gap size: accepts a named preset, a pixel number, a CSS length, or a `[rowGap, columnGap]` pair. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| number \| string \| [number \| string, number \| string]` | `'md'` |
| `direction` | Main-axis arrangement direction. | `'row' \| 'column'` | `'row'` |
| `align` | Cross-axis alignment. | `'flex-start' \| 'flex-end' \| 'center' \| 'baseline' \| 'stretch'` | `'center'` in rows, `'stretch'` in columns |
| `justify` | Main-axis alignment. | `'flex-start' \| 'flex-end' \| 'center' \| 'space-around' \| 'space-between' \| 'space-evenly'` | `'flex-start'` |
| `wrap` | Allows items to wrap onto additional lines. | `boolean` | `false` |
| `block` | Fills available width as a block container; set `false` for inline layout. | `boolean` | `true` |

### Space Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Grouped items rendered inside the container. |
| `split` | `ReactNode` | Separator node inserted between consecutive non-empty items (the last item has no trailing separator). |

### Space Methods

`ref` (typed as `SpaceInstance`) points to the outer wrapper `HTMLDivElement`.

## Types

```ts
import {
  Space,
  type SpaceInstance,
  type SpaceProps,
  type SpaceSize,
} from '@maple-design/ui-react'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-space-size-lg-column-gap` | `var(--mp-sys-space-5)` | Component styling |
| `--mp-space-size-lg-row-gap` | `var(--mp-sys-space-6)` | Component styling |
| `--mp-space-size-md-column-gap` | `var(--mp-sys-space-4)` | Component styling |
| `--mp-space-size-md-row-gap` | `var(--mp-sys-space-5)` | Component styling |
| `--mp-space-size-sm-column-gap` | `var(--mp-sys-space-3)` | Component styling |
| `--mp-space-size-sm-row-gap` | `var(--mp-sys-space-4)` | Component styling |
| `--mp-space-size-xl-column-gap` | `var(--mp-sys-space-6)` | Component styling |
| `--mp-space-size-xl-row-gap` | `var(--mp-sys-space-8)` | Component styling |
| `--mp-space-size-xs-column-gap` | `var(--mp-sys-space-2)` | Component styling |
| `--mp-space-size-xs-row-gap` | `var(--mp-sys-space-2)` | Component styling |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-space-size-lg-column-gap: var(--mp-sys-space-5);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
