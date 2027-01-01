## API

Import `Avatar` and `AvatarGroup` from `@maple-design/ui-react/avatar` and the stylesheet from `@maple-design/ui-react/avatar/style`.

### Avatar Props

Without `imageUrl` or `resolveUrl`, pass initials or a custom graphic via `children`. With `imageUrl` or `resolveUrl`, `Avatar` displays the `loading` image (or `children` / a built-in placeholder) while loading, and falls back to `errorContent` (or the `error` image / built-in fallback icon) on failure.

For private object storage (OSS / S3 / MinIO presigned avatar URLs), keep `imageUrl` as a plain string: when an initial short-lived `imageUrl` is present, `Avatar` renders it immediately with zero extra requests and runs a single automatic `resolveUrl({ src })` refresh retry on `<img onError>` (such as 403 expiration) before transitioning to the error fallback and `onError`; when `imageUrl` is omitted (`fileKey`-only records) and `resolveUrl` is provided, `Avatar` renders its loading placeholder and resolves `{ src: undefined }` on mount (or once `IntersectionObserver` enters the viewport when `lazy` is `true`).

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `imageUrl` | Primary image source URL. Changing the URL starts a fresh loading cycle. | `string` | - |
| `resolveUrl` | Resolves or refreshes a dynamic presigned avatar URL on demand (respecting `lazy` via `IntersectionObserver` when `imageUrl` is omitted) and retries once on 403 load failure. | `(context: { src?: string }) => string \| undefined \| Promise<string \| undefined>` | - |
| `alt` | Alternative text for the image. | `string` | `""` |
| `objectFit` | CSS `object-fit` mode for rendered images. | `"fill" \| "contain" \| "cover" \| "none" \| "scale-down"` | `"cover"` |
| `lazy` | Defers fetching offscreen images using native lazy loading. | `boolean` | `false` |
| `loading` | Placeholder image URL shown while `imageUrl` is loading. | `string` | - |
| `error` | Fallback image URL shown when `imageUrl` fails to load. | `string` | - |
| `shape` | Avatar shape (overridden by an enclosing `AvatarGroup` when present). | `"circle" \| "square"` | `"circle"` |
| `size` | Avatar width and height; numbers are treated as pixels and strings as CSS lengths (overridden by `AvatarGroup` when present). | `number \| string` | - |
| `autoFixFontSize` | Automatically scales down overflowing text avatars (overridden by `AvatarGroup` when present). | `boolean` | `true` |
| `color` | Background color of the avatar. | `string` | - |
| `bordered` | Renders an outer border around the avatar. | `boolean` | `false` |
| `borderColor` | Color of the outer border. | `string` | - |
| `hoverable` | Enables hover enlargement feedback. | `boolean` | `false` |
| `triggerType` | Presentation mode for `triggerIcon`. A decorative trigger lets the avatar respond to `Enter` and `Space`, whereas an embedded interactive control keeps its own keyboard behavior. | `"button" \| "overlay"` | `"button"` |
| `triggerIconStyle` | Inline styles applied to the trigger icon container. | `CSSProperties` | - |
| `triggerAriaLabel` | Accessible name for the trigger affordance. | `string` | - |

### Avatar Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Main avatar content when `imageUrl` is omitted, or loading fallback content when `imageUrl` is set without `loading`. |
| `errorContent` | `ReactNode` | Custom fallback node rendered when `imageUrl` fails, taking precedence over `error`. |
| `triggerIcon` | `ReactNode` | Action icon or interactive control rendered in the button badge or hover overlay. |

### Avatar Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onLoad` | `() => void` | Fired once when `imageUrl` finishes loading, including SSR images already loaded before React hydration. |
| `onError` | `() => void` | Fired when `imageUrl` fails to load. |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Fired on clicks targeting the avatar or its rendered DOM subtree (actions rendered into separate portal hosts handle their own events). |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | Fired on keydown events within the avatar or its rendered DOM subtree. |

### Avatar Methods

`ref` (`AvatarInstance`) forwards to the root native `HTMLDivElement`.

### AvatarGroup Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `shape` | Shared shape applied to all grouped avatars. | `"circle" \| "square"` | `"circle"` |
| `size` | Shared size applied to all grouped avatars; numeric values are in pixels. | `number \| string` | - |
| `autoFixFontSize` | Shared text-fitting behavior for grouped avatars. | `boolean` | `true` |
| `maxCount` | Maximum number of directly visible avatars (`0` means unlimited); overflow items collapse into a `+N` trigger with a `Popover`. | `number` | `0` |
| `maxStyle` | Inline styles applied to the `+N` summary avatar. | `CSSProperties` | - |
| `maxPopoverProps` | Props forwarded to the overflow `Popover`. | `Omit<PopoverProps, "children" \| "content" \| "renderReference">` | - |
| `offset` | Overlap offset between adjacent avatars. | `number \| string` | - |
| `vertical` | Stacks avatars vertically when `true`. | `boolean` | `false` |
| `zIndexAscend` | Increases `z-index` in DOM order instead of placing earlier avatars on top. | `boolean` | `false` |

### AvatarGroup Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `Avatar` elements rendered inside the group. |

### AvatarGroup Methods

`ref` (`AvatarGroupInstance`) forwards to the group's root native `HTMLDivElement`.

## Types

```ts
import {
  avatarObjectFits,
  AvatarGroup,
  Avatar,
  type AvatarGroupInstance,
  type AvatarGroupProps,
  type AvatarInstance,
  type AvatarProps,
  type AvatarShape,
} from '@maple-design/ui-react'
```

```ts
export type AvatarInstance = HTMLDivElement
export type AvatarGroupInstance = HTMLDivElement
```

## CSS Variables

Text, summary counts, and button-style trigger icons use the primary content role. Borders follow the ordinary container surface; only icons on the dark interaction overlay use `content-on-dark`. The `fill-4` avatar background, trigger background/hover step, and translucent black overlay remain component visual values. If the `color` prop changes the avatar background, check text contrast and override `text-color` when needed. Maple's dark avatar background remains a component-specific `#303030`.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-avatar-background-color` | `var(--mp-sys-color-fill-strong)` | `background-color` |
| `--mp-avatar-border-color` | `var(--mp-sys-color-surface-default)` | `border` |
| `--mp-avatar-border-width` | `2px` | `border` |
| `--mp-avatar-circle-border-radius` | `50%` | `border-radius` |
| `--mp-avatar-font-size-max-count` | `20px` | `font-size` |
| `--mp-avatar-font-size-text` | `20px` | `font-size` |
| `--mp-avatar-font-weight-text` | `500` | `font-weight` |
| `--mp-avatar-group-item-border` | `var(--mp-sys-color-surface-default)` | `border` |
| `--mp-avatar-group-item-border-width` | `2px` | `border` |
| `--mp-avatar-group-offset` | `-10px` | `margin-block-start`, `margin-inline-start` |
| `--mp-avatar-group-popover-item-spacing` | `8px` | `gap` |
| `--mp-avatar-hover-transform` | `scale(1.1)` | `transform` |
| `--mp-avatar-max-count-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-avatar-motion-duration` | `0.2s` | `transition` |
| `--mp-avatar-size-default` | `40px` | `height`, `width` |
| `--mp-avatar-size-trigger-button` | `20px` | `height`, `width` |
| `--mp-avatar-size-trigger-icon` | `12px` | `font-size` |
| `--mp-avatar-spacing-trigger-button-bottom` | `4px` | `bottom` |
| `--mp-avatar-spacing-trigger-button-right` | `4px` | `inset-inline-end` |
| `--mp-avatar-square-border-radius` | `4px` | `border-radius` |
| `--mp-avatar-text-color` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-avatar-text-padding-inline` | `4px` | `padding-inline` |
| `--mp-avatar-trigger-button-background-color` | `var(--mp-sys-color-fill-subtle)` | `background-color` |
| `--mp-avatar-trigger-button-background-color-hover` | `var(--mp-sys-color-fill-default)` | `background-color` |
| `--mp-avatar-trigger-button-border-radius` | `50%` | `border-radius` |
| `--mp-avatar-trigger-icon-button` | `var(--mp-sys-color-content-primary)` | `color` |
| `--mp-avatar-trigger-overlay-background-color` | `color-mix(in srgb, var(--mp-color-black) 60%, transparent)` | `background-color` |
| `--mp-avatar-trigger-overlay-font-size` | `16px` | `font-size` |
| `--mp-avatar-trigger-overlay-icon` | `var(--mp-sys-color-content-on-dark)` | `color` |
| `--mp-avatar-z-index-overlay` | `0` | `z-index` |
| `--mp-avatar-z-index-overlay-hover` | `2` | `z-index` |
| `--mp-avatar-z-index-trigger` | `1` | `z-index` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-avatar-border-color: var(--mp-sys-color-surface-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Reduced motion

Built-in CSS transitions follow `prefers-reduced-motion: reduce`. Removing transitions does not change final visibility, selected/expanded state or event semantics. Applications control custom animations inside slots.
