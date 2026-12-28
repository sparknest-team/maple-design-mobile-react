## API

Import `Card` and its types from `@maple-design/ui-react/card`, and its stylesheet from `@maple-design/ui-react/card/style`. Native root `div` attributes can be combined with the props below.

### Card Props

In `direction="column"` layout, control floating expansion via `floating`. After a mounted `Card` moves into a same-origin `iframe`, pressing `Escape` inside the panel closes it immediately. Name the expanded dialog with `aria-labelledby` (`ariaLabelledby`) when using a custom visible heading, or rely on a plain-text `title` or `aria-label` (`ariaLabel`) when no custom `header` is supplied.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `variant` | Visual card surface variant. | `"default" \| "outline" \| "tonal"` | `"outline"` |
| `size` | Content density and spacing scale. | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` |
| `direction` | Layout axis for cover and body content. | `"column" \| "row" \| "row-reverse"` | `"column"` |
| `footerAlign` | Horizontal alignment of footer content relative to reading direction. | `"start" \| "center" \| "end"` | `"end"` |
| `hoverable` | Enables hover visual feedback. | `boolean` | `false` |
| `ripple` | Enables pointer ripple feedback. | `boolean` | `false` |
| `elevation` | Shadow elevation (`0`–`24`) for the `"default"` variant; `true` selects level `1`. | `boolean \| number` | `0` |
| `headingLevel` | Renders `title` as a native heading (`<h1>`–`<h6>`); uses a `<span>` when omitted. | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | - |
| `titleStyle` | Inline styles applied to the title element. | `CSSProperties` | - |
| `topDivider` | Shows a divider above the body section. | `boolean` | `false` |
| `bottomDivider` | Shows a divider below the body section. | `boolean` | `false` |
| `flush` | Removes body padding while preserving header and footer insets so full-width rows, cells, or tables span edge-to-edge. | `boolean` | `false` |
| `imageSrc` | Built-in cover image URL (`cover` takes precedence when provided). | `string` | - |
| `imageAlt` | Alternative text for `imageSrc`; pass descriptive text for informative images or `""` for decorative images. | `string` | - |
| `imageFit` | CSS `object-fit` mode for the built-in cover image. | `"fill" \| "contain" \| "cover" \| "none" \| "scale-down"` | `"cover"` |
| `imageWidth` | Width of the built-in cover image. | `string \| number` | - |
| `imageHeight` | Height of the built-in cover image. | `string \| number` | - |
| `floating` | Controlled expanded floating state (available in `"column"` direction). | `boolean` | `false` |
| `floatingDuration` | Floating expansion and collapse transition duration in milliseconds. | `number` | `250` |
| `ariaLabel` | Accessible name for the expanded floating panel (alias of `aria-label`). | `string` | - |
| `ariaLabelledby` | ID reference naming the expanded floating panel (alias of `aria-labelledby`). | `string` | - |
| `closeButtonAriaLabel` | Accessible name for the default floating close button. | `string` | - |

### Card Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Primary heading content. |
| `subtitle` | `ReactNode` | Secondary subtitle content in the heading area. |
| `description` | `ReactNode` | Supporting description content in the heading area. |
| `titleAction` | `ReactNode` | Trailing action node in the heading area. |
| `header` | `ReactNode` | Custom header node replacing the default heading composition. |
| `cover` | `ReactNode` | Custom cover node taking precedence over `imageSrc`. |
| `children` | `ReactNode` | Main card body content. |
| `footer` | `ReactNode` | Footer content rendered at the bottom of the card. |
| `floatingContent` | `ReactNode` | Additional body content displayed while the floating panel is expanded. |
| `closeButton` | `ReactNode \| ((close: () => void) => ReactNode)` | Custom close control for the floating panel. A render function receives `close()`; a retained `close` callback invokes the latest handler and becomes inactive while the card is hidden by React `Activity` or unmounted. |

### Card Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onFloatingChange` | `(value: boolean) => void` | Fired with `false` when the floating panel requests closure so the caller can update `floating`. |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Fired for clicks inside the card's DOM; portal buttons mounted into outside containers keep their own click handlers. |

### Card Methods

`ref` (`CardInstance`) forwards to the root native `HTMLDivElement`.

## Types

```ts
import {
  Card,
  type CardDirection,
  type CardFit,
  type CardFooterAlign,
  type CardHeadingLevel,
  type CardInstance,
  type CardProps,
  type CardSize,
  type CardVariant,
} from '@maple-design/ui-react'
```

```ts
export type CardVariant = (typeof cardVariants)[number]
export type CardSize = ComponentSize
export type CardHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6
export type CardDirection = (typeof cardDirections)[number]
export type CardFooterAlign = "start" | "center" | "end"
export type CardFit = "fill" | "contain" | "cover" | "none" | "scale-down"
export type CardInstance = HTMLDivElement
```

## CSS Variables

Regular/filled backgrounds and borders use `surface-default`, `surface-muted` and `border-default`. Titles, body and secondary text use `content-primary`, `content-tertiary` and `content-secondary`. Expanded floating buttons use `content-primary`; text and icons on dark close buttons use `content-on-dark`.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-card-animation-duration` | `var(--mp-sys-motion-duration-slow)` | `transition` |
| `--mp-card-animation-easing` | `var(--mp-sys-motion-easing-standard)` | `transition-timing-function` |
| `--mp-card-background-color` | `var(--mp-sys-color-surface-default)` | `background` |
| `--mp-card-border-color` | `var(--mp-sys-surface-card-border-color)` | `border` |
| `--mp-card-border-radius` | `var(--mp-sys-surface-card-border-radius)` | `border-radius` |
| `--mp-card-border-width` | `var(--mp-sys-surface-card-border-width)` | `border` |
| `--mp-card-box-shadow` | `var(--mp-sys-surface-card-shadow)` | `box-shadow` |
| `--mp-card-close-button-background-color` | `#212121` | `background-color` |
| `--mp-card-close-button-border-radius` | `50%` | `border-radius` |
| `--mp-card-close-button-icon-size` | `24px` | `font-size` |
| `--mp-card-close-button-size` | `56px` | `height`, `width` |
| `--mp-card-close-button-text-color` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-card-content-color` | `var(--mp-sys-color-content-tertiary)` | `color` |
| `--mp-card-content-font-size` | `15px` | `font-size` |
| `--mp-card-content-margin` | `16px 0 0 0` | `margin` |
| `--mp-card-content-padding` | `0 16px` | `padding` |
| `--mp-card-content-row-margin` | `16px 0 0 0` | `margin` |
| `--mp-card-description-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-card-description-font-size` | `15px` | `font-size` |
| `--mp-card-description-margin` | `6px 0 0 0` | `margin` |
| `--mp-card-description-padding` | `0 16px` | `padding` |
| `--mp-card-filled-background-color` | `var(--mp-sys-color-surface-muted)` | `background-color` |
| `--mp-card-floating-buttons-bottom` | `16px` | `bottom` |
| `--mp-card-floating-buttons-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-card-floating-buttons-right` | `16px` | `inset-inline-end` |
| `--mp-card-footer-bottom` | `9px` | `bottom` |
| `--mp-card-footer-margin` | `16px 0 0 0` | `margin` |
| `--mp-card-footer-padding` | `0 16px` | `padding` |
| `--mp-card-footer-right` | `13px` | `inset-inline-end`, `inset-inline-start` |
| `--mp-card-heading-size-step` | `1px` | `font-size` |
| `--mp-card-hover-shadow` | `var(--mp-sys-shadow-sm)` | `box-shadow` |
| `--mp-card-image-height` | `200px` | `height` |
| `--mp-card-image-width` | `100%` | `width` |
| `--mp-card-line-height` | `22px` | `line-height` |
| `--mp-card-outline-color` | `var(--mp-card-border-color)` | `border` |
| `--mp-card-padding` | `0 0 15px 0` | `padding` |
| `--mp-card-row-height` | `140px` | `min-height` |
| `--mp-card-row-image-width` | `140px` | `width` |
| `--mp-card-row-line-height` | `1.5` | `line-height` |
| `--mp-card-size-lg-section-margin` | `20px 0 0` | `margin` |
| `--mp-card-size-lg-section-padding` | `0 20px` | `padding` |
| `--mp-card-size-lg-title-font-size` | `20px` | `font-size` |
| `--mp-card-size-sm-section-margin` | `12px 0 0` | `margin` |
| `--mp-card-size-sm-section-padding` | `0 12px` | `padding` |
| `--mp-card-size-sm-title-font-size` | `20px` | `font-size` |
| `--mp-card-size-xl-section-margin` | `24px 0 0` | `margin` |
| `--mp-card-size-xl-section-padding` | `0 24px` | `padding` |
| `--mp-card-size-xl-title-font-size` | `20px` | `font-size` |
| `--mp-card-size-xs-section-margin` | `8px 0 0` | `margin` |
| `--mp-card-size-xs-section-padding` | `0 8px` | `padding` |
| `--mp-card-size-xs-title-font-size` | `20px` | `font-size` |
| `--mp-card-subtitle-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-card-subtitle-font-size` | `15px` | `font-size` |
| `--mp-card-subtitle-margin` | `10px 0 0 0` | `margin` |
| `--mp-card-subtitle-padding` | `0 16px` | `padding` |
| `--mp-card-subtitle-row-margin` | `-8px 0 0 0` | `margin` |
| `--mp-card-title-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-card-title-font-size` | `20px` | `font-size` |
| `--mp-card-title-margin` | `16px 0 0 0` | `margin` |
| `--mp-card-title-padding` | `0 16px` | `padding` |
| `--mp-card-title-row-margin` | `16px 0 12px` | `margin` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-card-background-color: var(--mp-sys-color-surface-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Sizing and motion

Use `--mp-card-content-row-margin` for horizontal content spacing. `--mp-card-animation-duration` defaults to `var(--mp-sys-motion-duration-slow)` and `--mp-card-animation-easing` to `var(--mp-sys-motion-easing-standard)`. Reduced motion disables Card transitions.
