## API

Import `IndexBar` and `IndexAnchor` (or `IndexBar.Anchor`) from `@maple-design/ui-react/index-bar`, and load `@maple-design/ui-react/index-bar/style` when using on-demand styles.

When a cached `IndexBar` becomes visible again after being hidden by React `Activity`, it restores the active anchor once anchors finish registering without incrementing `onClick` or `onChange` counts; an explicit `scrollTo` call issued during reveal takes precedence.

### IndexBar Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `sticky` | Pins section anchor headings while scrolling. | `boolean` | `true` |
| `stickyCssMode` | Uses native CSS `position: sticky` for pinned headings. | `boolean` | `false` |
| `stickyOffsetTop` | Top offset for sticky headings and jump alignment (number in pixels or CSS length). | `number \| string` | `0` |
| `hideList` | Hides the side index button list while keeping anchors and `scrollTo` active. | `boolean` | `false` |
| `zIndex` | Base stack level (`z-index`) for sticky headings and the index bar. | `number \| string` | `1` |
| `highlightColor` | Highlight color applied to the active index item. | `string` | - |
| `duration` | Smooth jump duration in milliseconds (number or numeric string). | `number \| string` | `0` |

### IndexBar Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderAnchorName` | `(index: string \| number) => ReactNode` | Custom renderer for side index button content (preserve a meaningful accessible label). |
| `children` | `ReactNode` | Section list containing `IndexBar.Anchor` elements and items. |

### IndexBar Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(index: string \| number) => void` | Fired first when a user manually activates an index button. |
| `onChange` | `(index: string \| number) => void` | Fired whenever manual activation or scrolling produces a new active index. |

### IndexBar Methods

Access `IndexBarInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `scrollTo` | `(index: string \| number, options?: { event?: boolean }) => void` | Scrolls the owning scroll container to the matching anchor; pass `{ event: false }` to suppress `onChange` for that jump. |

### IndexAnchor Props

`IndexAnchor` and `IndexBar.Anchor` expose the same anchor heading component.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `index` | Unique anchor identifier. | `string \| number` | - |

### IndexAnchor Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom heading content replacing the default `index` text. |

### IndexAnchor Methods

`ref` (`IndexAnchorInstance`) forwards to the anchor heading's native `HTMLDivElement`.

## Types

```ts
import {
  IndexAnchor,
  IndexBar,
  type IndexAnchorInstance,
  type IndexAnchorProps,
  type IndexBarInstance,
  type IndexBarProps,
  type IndexBarScrollToOptions,
} from '@maple-design/ui-react'
```

| Type | Description |
| --- | --- |
| `IndexBarProps` | Public props interface for `IndexBar`. |
| `IndexAnchorProps` | Public props interface for `IndexAnchor`. |
| `IndexBarScrollToOptions` | Options accepted by `scrollTo` (`{ event?: boolean }`). |
| `IndexBarInstance` | Instance handle exposed by `IndexBar`. |
| `IndexAnchorInstance` | Native `HTMLDivElement` ref type for `IndexAnchor`. |

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-index-bar-list-bottom` | `auto` | `bottom` |
| `--mp-index-bar-list-item-active-color` | `var(--mp-sys-color-content-danger)` | `color` |
| `--mp-index-bar-list-item-color` | `var(--mp-sys-color-content-brand)` | `color` |
| `--mp-index-bar-list-item-font-size` | `var(--mp-font-size-xs)` | `font-size` |
| `--mp-index-bar-list-item-height` | `14px` | `height` |
| `--mp-index-bar-list-item-padding` | `0 10px` | `padding` |
| `--mp-index-bar-list-left` | `auto` | `inset-inline-start` |
| `--mp-index-bar-list-right` | `0` | `inset-inline-end` |
| `--mp-index-bar-list-top` | `50%` | `top` |
| `--mp-index-bar-list-transform` | `translate(0, -50%)` | `transform` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-index-bar-list-item-active-color: var(--mp-sys-color-content-danger);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
