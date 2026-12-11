## API

Import `IndexBar` and `IndexAnchor` (or `IndexBar.Anchor`) from `@maple-design/ui-react/index-bar`, and load `@maple-design/ui-react/index-bar/style` when using on-demand styles.

When a cached `IndexBar` becomes visible again after being hidden by React `Activity`, it restores the active anchor once anchors finish registering without incrementing `onClick` or `onChange` counts; an explicit `scrollTo` call issued during reveal takes precedence.

### IndexBar Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sticky` | `boolean` | `true` | Pins section anchor headings while scrolling. |
| `stickyCssMode` | `boolean` | `false` | Uses native CSS `position: sticky` for pinned headings. |
| `stickyOffsetTop` | `number \| string` | `0` | Top offset for sticky headings and jump alignment (number in pixels or CSS length). |
| `hideList` | `boolean` | `false` | Hides the side index button list while keeping anchors and `scrollTo` active. |
| `zIndex` | `number \| string` | `1` | Base stack level (`z-index`) for sticky headings and the index bar. |
| `highlightColor` | `string` | - | Highlight color applied to the active index item. |
| `duration` | `number \| string` | `0` | Smooth jump duration in milliseconds (number or numeric string). |

### IndexBar Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderAnchorName` | `(index: string \| number) => ReactNode` | Custom renderer for side index button content (preserve a meaningful accessible label). |
| `children` | `ReactNode` | Section list containing `IndexBar.Anchor` elements and items. |

### IndexBar Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(index: string \| number) => void` | Fired first when a user manually activates an index button. |
| `onChange` | `(index: string \| number) => void` | Fired whenever manual activation or scrolling produces a new active index. |

### IndexBar Instance Methods

Access `IndexBarInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `scrollTo` | `(index: string \| number, options?: { event?: boolean }) => void` | Scrolls the owning scroll container to the matching anchor; pass `{ event: false }` to suppress `onChange` for that jump. |

### IndexAnchor Props

`IndexAnchor` and `IndexBar.Anchor` expose the same anchor heading component.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `index` | `string \| number` | - | Unique anchor identifier. |

### IndexAnchor Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom heading content replacing the default `index` text. |

### IndexAnchor Ref

`ref` (`IndexAnchorInstance`) forwards to the anchor heading's native `HTMLDivElement`.

### Types

| Type | Description |
| --- | --- |
| `IndexBarProps` | Public props interface for `IndexBar`. |
| `IndexAnchorProps` | Public props interface for `IndexAnchor`. |
| `IndexBarScrollToOptions` | Options accepted by `scrollTo` (`{ event?: boolean }`). |
| `IndexBarInstance` | Instance handle exposed by `IndexBar`. |
| `IndexAnchorInstance` | Native `HTMLDivElement` ref type for `IndexAnchor`. |

### CSS Variables

| Variable | Description |
| --- | --- |
| `--mp-index-bar-list-top` | Top offset of the side index list. |
| `--mp-index-bar-list-bottom` | Bottom offset of the side index list. |
| `--mp-index-bar-list-left` | Left offset of the side index list (maps with reading direction). |
| `--mp-index-bar-list-right` | Right offset of the side index list (maps with reading direction). |
| `--mp-index-bar-list-transform` | Transform applied to the side index list. |
| `--mp-index-bar-list-item-color` | Default text color of index items. |
| `--mp-index-bar-list-item-active-color` | Active text color of index items. |
| `--mp-index-bar-list-item-font-size` | Font size of index items. |
| `--mp-index-bar-list-item-height` | Height of each index item. |
| `--mp-index-bar-list-item-padding` | Padding of each index item. |
