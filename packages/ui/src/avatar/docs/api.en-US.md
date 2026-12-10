## Avatar API

Import `Avatar` and `AvatarGroup` from `@maple-design/ui-react/avatar` and the stylesheet from `@maple-design/ui-react/avatar/style`.

### Avatar Props

Without `imageUrl`, pass initials or a custom graphic via `children`. With `imageUrl`, `Avatar` displays the `loading` image (or `children` / a built-in placeholder) while loading, and falls back to `errorContent` (or the `error` image / built-in fallback icon) on failure.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `imageUrl` | `string` | - | Primary image source URL. Changing the URL starts a fresh loading cycle. |
| `alt` | `string` | `""` | Alternative text for the image. |
| `objectFit` | `"fill" \| "contain" \| "cover" \| "none" \| "scale-down"` | `"cover"` | CSS `object-fit` mode for rendered images. |
| `lazy` | `boolean` | `false` | Defers fetching offscreen images using native lazy loading. |
| `loading` | `string` | - | Placeholder image URL shown while `imageUrl` is loading. |
| `error` | `string` | - | Fallback image URL shown when `imageUrl` fails to load. |
| `shape` | `"circle" \| "square"` | `"circle"` | Avatar shape (overridden by an enclosing `AvatarGroup` when present). |
| `size` | `number \| string` | - | Avatar width and height; numbers are treated as pixels and strings as CSS lengths (overridden by `AvatarGroup` when present). |
| `autoFixFontSize` | `boolean` | `true` | Automatically scales down overflowing text avatars (overridden by `AvatarGroup` when present). |
| `color` | `string` | - | Background color of the avatar. |
| `bordered` | `boolean` | `false` | Renders an outer border around the avatar. |
| `borderColor` | `string` | - | Color of the outer border. |
| `hoverable` | `boolean` | `false` | Enables hover enlargement feedback. |
| `triggerType` | `"button" \| "overlay"` | `"button"` | Presentation mode for `triggerIcon`. A decorative trigger lets the avatar respond to `Enter` and `Space`, whereas an embedded interactive control keeps its own keyboard behavior. |
| `triggerIconStyle` | `CSSProperties` | - | Inline styles applied to the trigger icon container. |
| `triggerAriaLabel` | `string` | - | Accessible name for the trigger affordance. |

### Avatar Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Main avatar content when `imageUrl` is omitted, or loading fallback content when `imageUrl` is set without `loading`. |
| `errorContent` | `ReactNode` | Custom fallback node rendered when `imageUrl` fails, taking precedence over `error`. |
| `triggerIcon` | `ReactNode` | Action icon or interactive control rendered in the button badge or hover overlay. |

### Avatar Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onLoad` | `() => void` | Fired once when `imageUrl` finishes loading, including SSR images already loaded before React hydration. |
| `onError` | `() => void` | Fired when `imageUrl` fails to load. |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Fired on clicks targeting the avatar or its rendered DOM subtree (actions rendered into separate portal hosts handle their own events). |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | Fired on keydown events within the avatar or its rendered DOM subtree. |

### Avatar Ref

`ref` (`AvatarInstance`) forwards to the root native `HTMLDivElement`.

### AvatarGroup Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `shape` | `"circle" \| "square"` | `"circle"` | Shared shape applied to all grouped avatars. |
| `size` | `number \| string` | - | Shared size applied to all grouped avatars; numeric values are in pixels. |
| `autoFixFontSize` | `boolean` | `true` | Shared text-fitting behavior for grouped avatars. |
| `maxCount` | `number` | `0` | Maximum number of directly visible avatars (`0` means unlimited); overflow items collapse into a `+N` trigger with a `Popover`. |
| `maxStyle` | `CSSProperties` | - | Inline styles applied to the `+N` summary avatar. |
| `maxPopoverProps` | `Omit<PopoverProps, "children" \| "content" \| "renderReference">` | - | Props forwarded to the overflow `Popover`. |
| `offset` | `number \| string` | - | Overlap offset between adjacent avatars. |
| `vertical` | `boolean` | `false` | Stacks avatars vertically when `true`. |
| `zIndexAscend` | `boolean` | `false` | Increases `z-index` in DOM order instead of placing earlier avatars on top. |

### AvatarGroup Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `Avatar` elements rendered inside the group. |

### AvatarGroup Ref

`ref` (`AvatarGroupInstance`) forwards to the group's root native `HTMLDivElement`.
