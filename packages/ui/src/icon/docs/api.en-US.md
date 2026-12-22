## API

Import `Icon` and `IconProvider` from `@maple-design/ui-react/icon`, and its stylesheet from `@maple-design/ui-react/icon/style`.

`Icon` renders a native `<span>` and forwards standard HTML and ARIA attributes. Name standalone informative artwork with `role="img"` and `aria-label` or `aria-labelledby`; hide decorative icons inside buttons with `aria-hidden="true"` and label the button instead.

### Icon Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `name` | Kebab-case icon name (e.g. `"check-circle"`) resolved from the nearest `IconProvider`; `children` takes precedence when supplied, and unregistered names render an empty `<span>`. | `string` | - |
| `size` | Icon size; numbers and numeric strings resolve to pixels, while other strings accept any CSS length. | `number \| string` | - |
| `color` | Icon color inherited by SVGs using `currentColor`. | `string` | - |
| `rotate` | Static rotation angle in degrees. | `number` | - |
| `spin` | Enables continuous rotation (honors `prefers-reduced-motion`). | `boolean` | `false` |
| `transition` | Transition duration in milliseconds (number or numeric string) when switching named glyphs. | `number \| string` | `0` |
| `animationClass` | Custom transition class replacing the default glyph-change animation class. | `string` | - |

### Icon Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom SVG or graphic node taking precedence over `name`. |

### Icon Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLSpanElement>) => void` | Fired on clicks targeting the `<span>` or its DOM descendants; controls portaled elsewhere retain their own click behavior. |

### Icon Methods

`ref` (`IconInstance`) forwards to the root native `HTMLSpanElement`.

### IconProvider Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `icons` | Scoped icon component registry for descendants (required); both `IconCheckCircle` and library alias `MIconCheckCircle` resolve `name="check-circle"`. | `Readonly<Record<string, ComponentType>>` | - |
| `children` | Descendant tree consuming the icon registry. | `ReactNode` | - |

## Types

```ts
import {
  Icon,
  IconProvider,
  type IconInstance,
  type IconProps,
} from '@maple-design/ui-react'
```

```ts
export type IconInstance = HTMLSpanElement
```

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-icon-size` | `inherit` | `font-size` |
| `--mp-icon-spin-duration` | `1s` | `animation` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-icon-size: inherit;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Motion

Built-in motion follows prefers-reduced-motion: reduce: content and state feedback remain, while decorative spinning, shimmer and ripples stop. Icon name changes display the latest value immediately and cancel unfinished phases, keeping CSS and JS durations aligned. Callers must adapt custom animation classes. Ripple duration/cleanup follows Ripple documentation; its historical 250ms rule is not an Icon duration limit.
