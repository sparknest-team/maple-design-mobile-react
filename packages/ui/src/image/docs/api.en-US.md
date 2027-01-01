## API

Import `Image`, `ImagePreview` (or `Image.Preview`), `ImagePreviewGroup` (or `Image.PreviewGroup`), `previewImage` (or `Image.preview`), and related types from `@maple-design/ui-react/image`. The stylesheet is `@maple-design/ui-react/image/style`.

### Image Props

For private object storage (OSS / S3 / MinIO presigned URLs) and mobile download governance, `Image`, `ImagePreview`, `ImagePreviewGroup`, and `previewImage` share a unified dynamic URL resolution and async guard contract:

- **Pure URL fields with on-demand `resolveUrl` signing**: `src` and `previewSrc` remain pure strings. When an initial short-lived `src` is present, the component renders it directly on first paint with zero extra requests, reuses resolved preview URLs across repeated modal close/reopen cycles while hitting browser cache, and calls `resolveUrl({ src, action })` for a single automatic retry only if loading fails (for example, an expired 403 signature). When initial `src` is omitted (such as `fileKey`-only JSON records), `resolveUrl` resolves `action: "thumbnail"` on mount (or once `IntersectionObserver` enters the viewport when `lazy` is `true`) and exchanges fresh URLs on demand for `"preview"` and `"download"` actions.
- **`beforeDownload` async guard separated from post-action `onDownload`**: Clicking the built-in toolbar download button automatically disables and locks the button while awaiting Promises from `resolveUrl` and `beforeDownload` to prevent duplicate clicks. Returning `false` or rejecting from `beforeDownload` vetoes or hands off the download (for example, custom `fetch + Blob` or hybrid `JSBridge` saving) without triggering native `<a>` download or `onDownload`, avoiding false analytics events. Returning `true` or `undefined` runs the built-in download and fires the pure `onDownload` notification callback for state sync and lossless analytics. Note: because browsers ignore `<a download>` on cross-origin URLs when the server omits `Content-Disposition: attachment` (built-in download sets `target="_blank"` so cross-origin fallback opens in a new tab instead of navigating away), use `beforeDownload` (`fetch -> Blob -> return false`) to force local file saving on cross-origin storage URLs.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `src` | Thumbnail image source URL; resolved dynamically on demand when omitted and `resolveUrl` is set. | `string` | - |
| `previewSrc` | High-resolution source URL used when opening the preview viewer (falls back to the resolved thumbnail URL or `src`). | `string` | - |
| `fallbackSrc` | Fallback image URL displayed if `src` (and a single `resolveUrl` retry) fails to load. | `string` | - |
| `resolveUrl` | Resolves or refreshes image URLs on demand or after a 403 load failure, distinguishing `"thumbnail"`, `"preview"`, and `"download"` via `context.action` and bridging to hosted single or grouped previews. | `(context: { src?: string; action: 'thumbnail' \| 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | - |
| `beforeDownload` | Async guard run before built-in toolbar download; locks the download button while pending, and aborts built-in download (suppressing `onDownload`) when returning `false` or rejecting. | `(context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | - |
| `alt` | Accessible alternative text for the image. | `string` | - |
| `width` | Width of the image container. | `string \| number` | - |
| `height` | Height of the image container. | `string \| number` | - |
| `objectFit` | CSS `object-fit` mode. | `"fill" \| "contain" \| "cover" \| "none" \| "scale-down"` | `"fill"` |
| `objectPosition` | Alignment of the image inside its box (CSS `object-position`). | `string` | `"50% 50%"` |
| `radius` | Corner border radius. | `string \| number` | `0` |
| `lazy` | Enables native lazy loading. | `boolean` | `false` |
| `title` | Caption bar title text. | `string` | - |
| `description` | Caption bar description text. | `string` | - |
| `loadDescription` | Caption text displayed while the image is loading. | `string` | - |
| `hideFooter` | Hides the caption footer bar. | `boolean \| "never"` | `false` |
| `footerPosition` | Renders the caption bar overlaid inside (`"inner"`) or below (`"outer"`) the image. | `"inner" \| "outer"` | `"inner"` |
| `footerClass` | Custom class name applied to the caption footer. | `string` | - |
| `showLoader` | Shows the built-in loading indicator while loading. | `boolean` | `false` |
| `ripple` | Enables ripple feedback on thumbnail activation. | `boolean` | `false` |
| `block` | Displays the wrapper as a block container. | `boolean` | `true` |
| `imgProps` | Native attributes forwarded to the thumbnail `<img>`. | `ImgHTMLAttributes<HTMLImageElement>` | - |
| `previewDisabled` | Disables opening the preview viewer on thumbnail click. | `boolean` | `false` |
| `open` | Controlled visibility of the hosted single-image preview. | `boolean` | - |
| `defaultOpen` | Initial visibility of the hosted preview in uncontrolled mode. | `boolean` | `false` |
| `popupContainer` | Portal mount target for the preview overlay. | `string \| HTMLElement \| false` | `"body"` |
| `previewedImgProps` | Native attributes forwarded to the previewed `<img>`. | `ImgHTMLAttributes<HTMLImageElement>` | - |
| `previewProps` | Extra viewer options forwarded to the hosted `ImagePreview`. | `Partial<ImagePreviewProps>` | - |

### Image Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `placeholder` | `ReactNode` | Custom placeholder content displayed while loading. |
| `loader` | `ReactNode` | Custom loading spinner node. |
| `error` | `ReactNode` | Custom error content displayed when loading fails. |
| `errorIcon` | `ReactNode` | Custom icon displayed in the error state. |
| `extra` | `ReactNode` | Trailing content inside the thumbnail caption bar. |
| `previewActions` | `ReactNode` | Custom toolbar actions forwarded to the hosted single-image preview. |

### Image Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fired when the hosted preview requests to open or close. |
| `onLoad` | `(event: SyntheticEvent<HTMLImageElement>) => void` | Fired when the thumbnail finishes loading. |
| `onError` | `(event: SyntheticEvent<HTMLImageElement>) => void` | Fired when the thumbnail fails to load (including after a failed `resolveUrl` retry). |
| `onDownload` | `(context: { url: string \| undefined }) => void` | Pure post-action notification fired with `{ url }` after built-in download executes, suitable for lossless analytics (not fired when `beforeDownload` returns `false` or rejects). |

### Image Methods

Access `ImageInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `showPreview` | `() => void` | Programmatically requests opening the image preview. |

### ImagePreview Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `src` | Image URL displayed in the viewer; resolved on open when omitted and `resolveUrl` is provided. | `string` | - |
| `resolveUrl` | Resolves or refreshes URLs on viewer open (`action: "preview"`, reusing resolved URLs across repeated close/reopen cycles), on a single 403 error retry, or on toolbar download (`action: "download"`). | `(context: { src?: string; action: 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | - |
| `beforeDownload` | Async guard before built-in toolbar download; disables the download button while pending and aborts built-in download without calling `onDownload` when returning `false` or rejecting. | `(context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | - |
| `open` | Controlled visibility of the viewer. | `boolean` | - |
| `defaultOpen` | Initial visibility in uncontrolled mode. | `boolean` | `false` |
| `popupContainer` | Portal mount target. | `string \| HTMLElement \| false` | `"body"` |
| `interaction` | Gesture and pointer interaction profile. | `"auto" \| "touch" \| "desktop"` | `"auto"` |
| `showToolbar` | Renders the zoom/rotate action toolbar. | `boolean` | `true` |
| `actionsLayout` | Selects and orders built-in toolbar actions. | `ImagePreviewActionName[]` | - |
| `defaultScale` | Initial zoom scale factor. | `number` | `1` |
| `minScale` | Minimum zoom scale factor. | `number` | `0.5` |
| `maxScale` | Maximum zoom scale factor. | `number` | `8` |
| `scaleStep` | Zoom increment/decrement step. | `number` | `0.5` |
| `wheelZoom` | Enables mouse-wheel zooming. | `boolean` | - |
| `keyboard` | Enables keyboard viewer shortcuts. | `boolean` | - |
| `draggable` | Allows panning the preview image by dragging. | `boolean` | `true` |
| `keepDragOffset` | Retains drag pan offsets across zoom/transform changes. | `boolean` | `false` |
| `imagePreventDefault` | Prevents native browser image drag default behavior. | `boolean` | `false` |
| `closable` | Shows the close button. | `boolean` | `true` |
| `overlayClosable` | Requests closure when clicking the backdrop. | `boolean` | `true` |
| `escToClose` | Requests closure when `Escape` is pressed. | `boolean` | `true` |
| `lockScroll` | Locks background scrolling while open. | `boolean` | `true` |
| `previewedImgProps` | Native attributes forwarded to the preview `<img>`. | `ImgHTMLAttributes<HTMLImageElement>` | - |

### ImagePreview Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `image` | `(props: ImagePreviewImageSlotProps) => ReactNode` | Custom image stage renderer receiving transform state and `src`. |
| `actions` | `ReactNode` | Custom toolbar actions content. |
| `closeIcon` | `ReactNode` | Custom close button icon. |
| `overlay` | `ReactNode` | Custom backdrop overlay content. |
| `extra` | `ReactNode` | Custom extra overlay content inside the viewer. |

### ImagePreview Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fired when the viewer requests a visibility change. |
| `onOpen` | `() => void` | Fired when the opening transition starts. |
| `onOpened` | `() => void` | Fired when the opening transition completes. |
| `onClose` | `() => void` | Fired when the closing transition starts. |
| `onClosed` | `() => void` | Fired when the closing transition completes. |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | Fired when `Escape` is pressed. |
| `onLongPress` | `() => void` | Fired on touch long-press on the previewed image. |
| `onDownload` | `(context: { url: string \| undefined }) => void` | Pure post-action notification fired with `{ url }` after built-in download executes. |

### ImagePreview Methods

Access `ImagePreviewInstance` via `ref` (visibility commands use the latest committed props):

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `() => void` | Requests opening the preview viewer. |
| `close` | `() => void` | Requests closing the preview viewer. |
| `reset` | `() => void` | Resets zoom, rotation, and pan offsets. |
| `zoomIn` | `() => void` | Zooms in by `scaleStep`. |
| `zoomOut` | `() => void` | Zooms out by `scaleStep`. |
| `zoomTo` | `(value: number) => void` | Zooms to an explicit scale factor. |
| `rotateLeft` | `() => void` | Rotates 90 degrees counter-clockwise. |
| `rotateRight` | `() => void` | Rotates 90 degrees clockwise. |
| `toggleFullscreen` | `() => Promise<void> \| undefined` | Toggles browser fullscreen mode. |

### ImagePreviewGroup Props

`ImagePreviewGroup` inherits all zoom, toolbar, and overlay props from `ImagePreview`. Image indices are 0-based; if an updated `images` list puts a controlled `value` out of range, the group displays the closest available image and requests updating to that index.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `images` | Explicit image URL array; when omitted, nested `Image` thumbnails register automatically (preferring each child `Image`'s `resolveUrl` / `beforeDownload` / `onDownload` before falling back to group-level handlers). | `readonly string[]` | - |
| `value` | Controlled active image index (0-based). | `number` | - |
| `defaultValue` | Initial uncontrolled active image index (0-based). | `number` | `0` |
| `loop` | Enables wraparound navigation between the first and last images. | `boolean` | `false` |
| `resolveUrl` | Resolves or refreshes slide preview (`"preview"`, reusing resolved slide URLs across repeated close/reopen cycles) and download (`"download"`) URLs by 0-based `index`, including a single retry per slide on 403 load failure. | `(context: { src?: string; index: number; action: 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | - |
| `beforeDownload` | Group-level async download guard receiving `{ url, index }`; locks the download action while pending and aborts built-in download without firing `onDownload` when returning `false` or rejecting. | `(context: { url: string \| undefined; index: number }) => boolean \| void \| Promise<boolean \| void>` | - |

### ImagePreviewGroup Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Grouped `Image` thumbnails and layout content. |
| `indicator` | `(info: { index: number; length: number }) => ReactNode` | Custom indicator renderer receiving the 0-based `index` and total `length`. |
| `actions` | `(info: { url: string \| undefined; index: number }) => ReactNode` | Custom toolbar actions renderer receiving the active effective `url` and 0-based `index`. |
| `extra` | `(info: { url: string \| undefined; index: number }) => ReactNode` | Custom extra content renderer receiving the active effective `url` and 0-based `index`. |

### ImagePreviewGroup Events

Each slide change invokes `onChange(next)` before `onChange(next, previous)`; across consecutive requests before a controlled `value` updates, `previous` tracks the prior requested index.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(index: number, previousIndex: number) => void` | Fired when switching images with the next and previous 0-based image indices. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the preview group requests to open or close. |
| `onLongPress` | `(index: number) => void` | Fired on long-press with the active 0-based image index. |
| `onDownload` | `(context: { url: string \| undefined; index: number }) => void` | Pure post-action notification fired with `{ url, index }` after built-in download completes. |

### ImagePreviewGroup Methods

In addition to all `ImagePreviewInstance` methods, `ImagePreviewGroupInstance` exposes:

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `(index?: number) => void` | Opens the group viewer, optionally jumping to a 0-based `index`. |
| `prev` | `() => void` | Navigates to the previous image. |
| `next` | `() => void` | Navigates to the next image. |
| `to` | `(index: number) => void` | Jumps to the specified 0-based `index`. |

### Image Service

| Method | Signature | Description |
| --- | --- | --- |
| `previewImage` | `(options?: ImagePreviewOptions \| string \| readonly string[]) => ImagePreviewExpose \| undefined` | Opens a browser preview imperatively from a URL, URL array, or `ImagePreviewOptions` (supporting `src`, `images`, `resolveUrl`, `beforeDownload`, `onDownload`—adapting `index: 0` for single-image calls—and group selection callbacks) and returns the `ImagePreviewGroupInstance` handle. |
| `Image.preview` | `(options?: ImagePreviewOptions \| string \| readonly string[]) => ImagePreviewExpose \| undefined` | Alias of `previewImage(options)`. |

## Types

```ts
import {
  ImagePreview,
  imagePreview,
  ImagePreviewFn,
  previewImage,
  ImagePreviewGroup,
  ImagePreviewAction,
  Image,
  type ImageInstance,
  type ImagePreviewActionInstance,
  type ImagePreviewActionName,
  type ImagePreviewActionProps,
  type ImagePreviewActionSlots,
  type ImagePreviewExpose,
  type ImagePreviewGroupInstance,
  type ImagePreviewGroupProps,
  type ImagePreviewGroupSlots,
  type ImagePreviewImageSlotProps,
  type ImagePreviewInstance,
  type ImagePreviewOptions,
  type ImagePreviewProps,
  type ImagePreviewSlots,
  type ImagePreviewUserOptions,
  type ImageProps,
  type ImageSlots,
} from '@maple-design/ui-react'
```

```ts
export type ImagePreviewActionName = | "prev" | "next" | "fullScreen" | "rotateLeft" | "rotateRight" | "originalSize" | "zoomOut" | "zoomIn" | "download" | "close"
export type ImagePreviewActionInstance = HTMLButtonElement
export type ImagePreviewUserOptions = ImagePreviewOptions | string | readonly string[]
```

## CSS Variables

The following CSS variables support customization with [ThemeProvider](/en-US/components/theme-provider/).

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--mp-image-preview-arrow-background-color` | `rgba(38, 38, 38, 0.92)` | `background-color` |
| `--mp-image-preview-arrow-background-color-hover` | `rgba(56, 56, 56, 0.96)` | `background-color` |
| `--mp-image-preview-arrow-color` | `#fff` | `color` |
| `--mp-image-preview-close-icon-right` | `14px` | `inset-inline-end` |
| `--mp-image-preview-close-icon-top` | `14px` | `top` |
| `--mp-image-preview-swipe-indicators-padding` | `16px 0` | `padding` |
| `--mp-image-preview-swipe-indicators-text-color` | `#ddd` | `color` |
| `--mp-image-preview-zoom-container-background-color` | `#000` | `background`, `background-color` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --mp-image-preview-arrow-background-color: rgba(38, 38, 38, 0.92);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
