## API

Import `Skeleton` (with `Skeleton.Line` and `Skeleton.Shape`), named exports `SkeletonLine` and `SkeletonShape`, and types `SkeletonProps`, `SkeletonLineProps`, `SkeletonShapeProps`, `SkeletonInstance`, `SkeletonLineInstance`, `SkeletonShapeInstance` from `@maple-design/ui-react/skeleton`, and load its stylesheet from `@maple-design/ui-react/skeleton/style`.

### Skeleton Props

When `loading` becomes `false`, `Skeleton` renders `children`. Fullscreen placeholders use fixed positioning, and shimmer animation respects reduced-motion preferences. `Skeleton`'s `ref` (typed as `SkeletonInstance`) points to the root `HTMLDivElement`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `loading` | Displays skeleton placeholders while `true` and `children` when `false`. | `boolean` | `true` |
| `animation` | Enables the shimmer animation effect. | `boolean` | `true` |
| `avatar` | Renders a leading avatar placeholder. | `boolean` | `false` |
| `avatarSize` | Avatar placeholder size as pixels or a CSS length. | `number \| string` | - |
| `card` | Renders a card block placeholder above text rows. | `boolean` | `false` |
| `cardHeight` | Card placeholder height as pixels or a CSS length. | `number \| string` | - |
| `title` | Renders a title bar placeholder. | `boolean` | `false` |
| `titleWidth` | Title placeholder width as pixels or a CSS length. | `number \| string` | - |
| `rows` | Number of text paragraph placeholder rows (fractional numbers floor). | `number \| string` | `3` |
| `rowsWidth` | Per-row widths as pixel numbers or CSS lengths. | `(number \| string)[]` | `[]` |
| `fullscreen` | Covers the viewport with a fullscreen placeholder while loading (takes priority over `template`). | `boolean` | `false` |
| `fullscreenZIndex` | `z-index` layer of the fullscreen placeholder. | `number \| string` | `100` |

### Skeleton Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Ready content rendered when `loading` is `false`. |
| `template` | `ReactNode` | Custom placeholder layout replacing the default skeleton structure while loading. |

### SkeletonLine Props

`SkeletonLine` (`Skeleton.Line`) renders a configurable group of text line placeholders. Its `ref` (typed as `SkeletonLineInstance`) points to `HTMLUListElement`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `rows` | Number of text placeholder lines. | `number` | `1` |
| `widths` | Width of each line as a number in pixels or a CSS length. | `(number \| string)[]` | `[]` |
| `lineHeight` | Height of each placeholder line in pixels. | `number` | `20` |
| `lineSpacing` | Vertical gap between lines in pixels. | `number` | `15` |

### SkeletonShape Props

`SkeletonShape` (`Skeleton.Shape`) renders a standalone geometric placeholder. Its `ref` (typed as `SkeletonShapeInstance`) points to `HTMLDivElement`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `shape` | Placeholder shape variant. | `'square' \| 'circle'` | `'square'` |
| `size` | Preset placeholder size scale. | `'sm' \| 'md' \| 'lg'` | `'md'` |

## Types

```ts
import {
  Skeleton,
  SkeletonLine,
  SkeletonShape,
  type SkeletonInstance,
  type SkeletonLineInstance,
  type SkeletonLineProps,
  type SkeletonProps,
  type SkeletonShapeInstance,
  type SkeletonShapeProps,
  type SkeletonShapeSize,
  type SkeletonShapeType,
  type SkeletonSize,
} from '@maple-design/ui-react'
```

```ts
export type SkeletonSize = number | string
export type SkeletonShapeSize = "sm" | "md" | "lg"
export type SkeletonShapeType = "square" | "circle"
export type SkeletonInstance = HTMLDivElement
export type SkeletonShapeInstance = HTMLDivElement
export type SkeletonLineInstance = HTMLUListElement
```

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-skeleton-animation-background-color` | `linear-gradient(90deg, transparent, var(--mp-sys-color-surface-default), transparent)` | `background` |
| `--mp-skeleton-animation-duration` | `1s` | `animation` |
| `--mp-skeleton-avatar-background-color` | `var(--mp-sys-color-state-hover)` | `background-color` |
| `--mp-skeleton-avatar-border-radius` | `50%` | `border-radius` |
| `--mp-skeleton-avatar-margin-right` | `var(--mp-sys-space-6)` | `margin-inline-end` |
| `--mp-skeleton-avatar-size` | `34px` | `height`, `width` |
| `--mp-skeleton-card-background-color` | `var(--mp-sys-color-state-hover)` | `background-color` |
| `--mp-skeleton-card-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-skeleton-card-height` | `160px` | `height` |
| `--mp-skeleton-card-margin-bottom` | `var(--mp-sys-space-6)` | `margin-bottom` |
| `--mp-skeleton-content-padding` | `var(--mp-sys-space-6)` | `padding` |
| `--mp-skeleton-row-border-radius` | `10px` | `border-radius` |
| `--mp-skeleton-row-height` | `12px` | `height` |
| `--mp-skeleton-row-margin-top` | `10px` | `margin-top` |
| `--mp-skeleton-shape-border-radius` | `var(--mp-sys-radius-md)` | `border-radius` |
| `--mp-skeleton-shape-size-lg` | `60px` | `height`, `width` |
| `--mp-skeleton-shape-size-md` | `48px` | `height`, `width` |
| `--mp-skeleton-shape-size-sm` | `36px` | `height`, `width` |
| `--mp-skeleton-title-background-color` | `var(--mp-sys-color-state-hover)` | `background-color` |
| `--mp-skeleton-title-border-radius` | `10px` | `border-radius` |
| `--mp-skeleton-title-width` | `50%` | `width` |
| `--mp-skeleton-transition-duration` | `var(--mp-sys-motion-duration-slow)` | `transition` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-skeleton-animation-background-color: linear-gradient(90deg, transparent, var(--mp-sys-color-surface-default), transparent);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
