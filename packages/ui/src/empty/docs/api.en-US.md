## API

Import `Empty` from `@maple-design/ui-react/empty` and its stylesheet from `@maple-design/ui-react/empty/style`.

### Empty Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `description` | Plain-text description; falls back to the active locale's default empty message when `children` is omitted. | `string` | - |
| `showDescription` | Controls visibility of the description area. | `boolean` | `true` |
| `imageUrl` | Image URL rendered in the graphic slot (`image` takes precedence when provided). | `string` | - |
| `alt` | Alternative text for `imageUrl`. | `string` | `""` |
| `imageSize` | Graphic size accepting a preset size name, numeric pixel value, or CSS length. | `"xs" \| "sm" \| "md" \| "lg" \| "xl" \| number \| string` | `"md"` |
| `showIcon` | Controls visibility of the graphic/icon slot. | `boolean` | `true` |

### Empty Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `image` | `ReactNode` | Custom graphic node replacing `imageUrl` and the built-in illustration. |
| `children` | `ReactNode` | Rich description content taking precedence over `description`. |
| `extra` | `ReactNode` | Recovery action content (such as refresh or reset buttons), remaining available even when `showDescription` or `showIcon` is `false`. |

### Empty Methods

`ref` (`EmptyInstance`) forwards to the root native `HTMLDivElement`.

## Types

```ts
import {
  Empty,
  type EmptyImageSize,
  type EmptyInstance,
  type EmptyProps,
} from '@maple-design/ui-react'
```

```ts
export type EmptyImageSize = ComponentSize | number | string
export type EmptyInstance = HTMLDivElement
```

## CSS Variables

Descriptions use low-emphasis text semantics; decorative icons use `content-decorative`, which must not be used for readable text. Custom images or slots may supply their own colors and are not forcibly recolored by `icon-color`. Sizing and spacing may follow mobile density while same-name tokens keep Cedar's responsibilities.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-empty-description-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-empty-description-font-size` | `14px` | `font-size` |
| `--mp-empty-description-line-height` | `1.5` | `line-height` |
| `--mp-empty-extra-margin-top` | `20px` | `margin-top` |
| `--mp-empty-icon-color` | `var(--mp-sys-color-content-decorative)` | `color` |
| `--mp-empty-image-margin-bottom` | `4px` | `margin-bottom` |
| `--mp-empty-padding` | `20px` | `padding` |
| `--mp-empty-size-lg` | `140px` | `font-size`, `height`, `width` |
| `--mp-empty-size-md` | `120px` | `font-size`, `height`, `width` |
| `--mp-empty-size-sm` | `100px` | `font-size`, `height`, `width` |
| `--mp-empty-size-xl` | `160px` | `font-size`, `height`, `width` |
| `--mp-empty-size-xs` | `80px` | `font-size`, `height`, `width` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-empty-description-color: var(--mp-sys-color-content-tertiary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
