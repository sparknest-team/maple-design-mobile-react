## API

Import `Section`, `SectionProps` and `SectionInstance` from `@maple-design/ui-react/section`, and load its stylesheet from `@maple-design/ui-react/section/style`.

### Section Props

`Section` automatically wires its heading and description to the `<section>` landmark's accessible name (`aria-labelledby`) and description (`aria-describedby`). When placed inside an inline `Form`, children inside `Section` retain the inline field layout.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `id` | Root DOM `id`, also used to derive heading and description element IDs. | `string` | - |
| `headingLevel` | Semantic HTML heading level (`h1` through `h6`). | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `4` |
| `size` | Spacing and typography size scale. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Visual surface and header divider variant. | `'heading-line' \| 'plain' \| 'tonal' \| 'outline'` | `'heading-line'` |
| `status` | Semantic accent status for the section and marker. | `'default' \| 'info' \| 'success' \| 'warning' \| 'danger'` | - |
| `showMarker` | Displays an accent marker bar. | `boolean` | `false` |
| `markerPlacement` | Places the marker beside the heading or along the full section edge. | `'title' \| 'section'` | `'title'` |
| `flush` | Removes body padding while preserving header insets so full-width rows, cells, or tables span edge-to-edge. | `boolean` | `false` |

### Section Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Section heading content. |
| `description` | `ReactNode` | Supporting description rendered beneath the heading. |
| `extra` | `ReactNode` | Optional trailing actions on the heading row. |
| `children` | `ReactNode` | Main body content of the section. |

### Section Methods

`ref` (typed as `SectionInstance`) points to the native `<section>` `HTMLElement`.

## Types

```ts
import {
  Section,
  type SectionHeadingLevel,
  type SectionInstance,
  type SectionMarkerPlacement,
  type SectionProps,
  type SectionSize,
  type SectionSlots,
  type SectionStatus,
  type SectionVariant,
} from '@maple-design/ui-react'
```

```ts
export type SectionSize = ComponentSize
export type SectionMarkerPlacement = "title" | "section"
export type SectionVariant = "heading-line" | "plain" | "tonal" | "outline"
export type SectionHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6
export type SectionInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-section-accent-color` | `var(--mp-sys-color-action-primary)` | `background`, `background-color`, `border`, `border-inline-start` |
| `--mp-section-after-gap` | `24px` | `margin-block`, `padding-block-start` |
| `--mp-section-before-gap` | `32px` | `padding-block-start` |
| `--mp-section-card-background-color` | `var(--mp-sys-color-surface-default)` | `background-color` |
| `--mp-section-card-box-shadow` | `var(--mp-sys-surface-card-shadow)` | `box-shadow` |
| `--mp-section-card-padding` | `16px` | `padding` |
| `--mp-section-card-border-radius` | `var(--mp-sys-surface-card-border-radius)` | `border-radius` |
| `--mp-section-content-size` | `14px` | `font-size` |
| `--mp-section-description-color` | `var(--mp-sys-color-content-secondary)` | `color` |
| `--mp-section-description-gap` | `4px` | `margin-block-start` |
| `--mp-section-description-line-height` | `20px` | `line-height` |
| `--mp-section-description-size` | `13px` | `font-size` |
| `--mp-section-divider-color` | `var(--mp-sys-color-border-default)` | `border-block-start` |
| `--mp-section-divider-width` | `var(--mp-sys-surface-card-border-width)` | `border`, `border-block-start`, `border-radius` |
| `--mp-section-header-gap` | `16px` | `margin-block-start` |
| `--mp-section-heading-gap` | `16px` | `margin-inline-start` |
| `--mp-section-heading-size-step` | `1px` | `font-size`, `line-height` |
| `--mp-section-marker-gap` | `12px` | `padding-inline-end`, `padding-inline-start`, `row-gap` |
| `--mp-section-marker-height` | `calc(100% - 1lh + 1em)` | `height` |
| `--mp-section-marker-border-radius` | `2px` | `border-radius` |
| `--mp-section-marker-width` | `3px` | `border-inline-start`, `padding-inline-start`, `width` |
| `--mp-section-outline-color` | `var(--mp-sys-color-border-default)` | `border` |
| `--mp-section-size-lg-card-padding` | `20px` | `padding` |
| `--mp-section-size-lg-header-gap` | `20px` | `margin-block-start` |
| `--mp-section-size-lg-marker-height` | `calc(100% - 1lh + 1em)` | `height` |
| `--mp-section-size-lg-title-line-height` | `28px` | `line-height` |
| `--mp-section-size-lg-title-size` | `16px` | `font-size` |
| `--mp-section-size-sm-card-padding` | `12px` | `padding` |
| `--mp-section-size-sm-header-gap` | `12px` | `margin-block-start` |
| `--mp-section-size-sm-marker-height` | `calc(100% - 1lh + 1em)` | `height` |
| `--mp-section-size-sm-title-line-height` | `20px` | `line-height` |
| `--mp-section-size-sm-title-size` | `16px` | `font-size` |
| `--mp-section-size-xl-card-padding` | `24px` | `padding` |
| `--mp-section-size-xl-header-gap` | `24px` | `margin-block-start` |
| `--mp-section-size-xl-marker-height` | `calc(100% - 1lh + 1em)` | `height` |
| `--mp-section-size-xl-title-line-height` | `32px` | `line-height` |
| `--mp-section-size-xl-title-size` | `16px` | `font-size` |
| `--mp-section-size-xs-card-padding` | `8px` | `padding` |
| `--mp-section-size-xs-header-gap` | `8px` | `margin-block-start` |
| `--mp-section-size-xs-marker-height` | `calc(100% - 1lh + 1em)` | `height` |
| `--mp-section-size-xs-title-line-height` | `18px` | `line-height` |
| `--mp-section-size-xs-title-size` | `16px` | `font-size` |
| `--mp-section-title-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-section-title-line-height` | `24px` | `line-height` |
| `--mp-section-title-size` | `16px` | `font-size` |
| `--mp-section-title-weight` | `600` | `font-weight` |
| `--mp-section-tonal-background-color` | `color-mix(in srgb, var(--mp-sys-color-surface-muted) 60%, var(--mp-section-card-background-color))` | `background-color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-section-accent-color: var(--mp-sys-color-action-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
