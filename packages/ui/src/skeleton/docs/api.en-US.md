## Skeleton API

Import `Skeleton` (with `Skeleton.Line` and `Skeleton.Shape`), named exports `SkeletonLine` and `SkeletonShape`, and types `SkeletonProps`, `SkeletonLineProps`, `SkeletonShapeProps`, `SkeletonInstance`, `SkeletonLineInstance`, `SkeletonShapeInstance` from `@maple-design/ui-react/skeleton`, and load its stylesheet from `@maple-design/ui-react/skeleton/style`.

### Skeleton Props

When `loading` becomes `false`, `Skeleton` renders `children`. Fullscreen placeholders use fixed positioning, and shimmer animation respects reduced-motion preferences. `Skeleton`'s `ref` (typed as `SkeletonInstance`) points to the root `HTMLDivElement`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `loading` | `boolean` | `true` | Displays skeleton placeholders while `true` and `children` when `false`. |
| `animation` | `boolean` | `true` | Enables the shimmer animation effect. |
| `avatar` | `boolean` | `false` | Renders a leading avatar placeholder. |
| `avatarSize` | `number \| string` | - | Avatar placeholder size as pixels or a CSS length. |
| `card` | `boolean` | `false` | Renders a card block placeholder above text rows. |
| `cardHeight` | `number \| string` | - | Card placeholder height as pixels or a CSS length. |
| `title` | `boolean` | `false` | Renders a title bar placeholder. |
| `titleWidth` | `number \| string` | - | Title placeholder width as pixels or a CSS length. |
| `rows` | `number \| string` | `3` | Number of text paragraph placeholder rows (fractional numbers floor). |
| `rowsWidth` | `(number \| string)[]` | `[]` | Per-row widths as pixel numbers or CSS lengths. |
| `fullscreen` | `boolean` | `false` | Covers the viewport with a fullscreen placeholder while loading (takes priority over `template`). |
| `fullscreenZIndex` | `number \| string` | `100` | `z-index` layer of the fullscreen placeholder. |

### Skeleton Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Ready content rendered when `loading` is `false`. |
| `template` | `ReactNode` | Custom placeholder layout replacing the default skeleton structure while loading. |

### SkeletonLine Props

`SkeletonLine` (`Skeleton.Line`) renders a configurable group of text line placeholders. Its `ref` (typed as `SkeletonLineInstance`) points to `HTMLUListElement`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rows` | `number` | `1` | Number of text placeholder lines. |
| `widths` | `(number \| string)[]` | `[]` | Width of each line as a number in pixels or a CSS length. |
| `lineHeight` | `number` | `20` | Height of each placeholder line in pixels. |
| `lineSpacing` | `number` | `15` | Vertical gap between lines in pixels. |

### SkeletonShape Props

`SkeletonShape` (`Skeleton.Shape`) renders a standalone geometric placeholder. Its `ref` (typed as `SkeletonShapeInstance`) points to `HTMLDivElement`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `shape` | `'square' \| 'circle'` | `'square'` | Placeholder shape variant. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Preset placeholder size scale. |
