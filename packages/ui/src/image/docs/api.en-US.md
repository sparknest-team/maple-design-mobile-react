## API

Import `Image`, `ImagePreview` (or `Image.Preview`), `ImagePreviewGroup` (or `Image.PreviewGroup`), `previewImage` (or `Image.preview`), and related types from `@maple-design/ui-react/image`. The stylesheet is `@maple-design/ui-react/image/style`.

### Image Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `src` | Thumbnail image source URL. | `string` | - |
| `previewSrc` | High-resolution source URL used when opening the preview viewer (falls back to `src`). | `string` | - |
| `fallbackSrc` | Fallback image URL displayed if `src` fails to load. | `string` | - |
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
| `onError` | `(event: SyntheticEvent<HTMLImageElement>) => void` | Fired when the thumbnail fails to load. |

### Image Methods

Access `ImageInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `showPreview` | `() => void` | Programmatically requests opening the image preview. |

### ImagePreview Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `src` | Image URL displayed in the viewer. | `string` | - |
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

`ImagePreviewGroup` inherits all zoom, toolbar, and overlay props from `ImagePreview`. Images are 1-based; if an updated `images` list puts a controlled `value` out of range, the group displays the closest available image and requests updating to that number.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `images` | Explicit image URL array; when omitted, nested `Image` thumbnails register automatically. | `readonly string[]` | - |
| `value` | Controlled active image number (1-based). | `number` | - |
| `defaultValue` | Initial uncontrolled active image number (1-based). | `number` | `1` |
| `loop` | Enables wraparound navigation between the first and last images. | `boolean` | `false` |

### ImagePreviewGroup Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Grouped `Image` thumbnails and layout content. |
| `indicator` | `(info: { imageNumber: number; length: number }) => ReactNode` | Custom indicator renderer receiving the 1-based `imageNumber` and total `length`. |
| `actions` | `(info: { url: string \| undefined }) => ReactNode` | Custom toolbar actions renderer receiving the active `url`. |
| `extra` | `(info: { url: string \| undefined }) => ReactNode` | Custom extra content renderer receiving the active `url`. |

### ImagePreviewGroup Events

Each slide change invokes `onValueChange(next)` before `onChange(next, previous)`; across consecutive requests before a controlled `value` updates, `previous` tracks the prior requested index.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(imageNumber: number) => void` | Fired when the active 1-based image number updates. |
| `onChange` | `(imageNumber: number, previousImageNumber: number) => void` | Fired when switching images with the next and previous 1-based image numbers. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the preview group requests to open or close. |
| `onLongPress` | `(imageNumber: number) => void` | Fired on long-press with the active 1-based image number. |

### ImagePreviewGroup Methods

In addition to all `ImagePreviewInstance` methods, `ImagePreviewGroupInstance` exposes:

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `(imageNumber?: number) => void` | Opens the group viewer, optionally jumping to a 1-based `imageNumber`. |
| `prev` | `() => void` | Navigates to the previous image. |
| `next` | `() => void` | Navigates to the next image. |
| `to` | `(imageNumber: number) => void` | Jumps to the specified 1-based `imageNumber`. |

### Image Service

| Method | Signature | Description |
| --- | --- | --- |
| `previewImage` | `(options?: ImagePreviewOptions \| string \| readonly string[]) => ImagePreviewExpose \| undefined` | Opens a browser preview imperatively from a URL, URL array, or `ImagePreviewOptions` (supporting `src`, `images`, and group selection callbacks) and returns the `ImagePreviewGroupInstance` handle. |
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
  type ImageFit,
  type ImageInstance,
  type ImageInteraction,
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
export type ImageInteraction = "auto" | "touch" | "desktop"
export type ImagePreviewActionName = | "prev" | "next" | "fullScreen" | "rotateLeft" | "rotateRight" | "originalSize" | "zoomOut" | "zoomIn" | "download" | "close"
export type ImagePreviewActionInstance = HTMLButtonElement
export type ImageFit = "fill" | "contain" | "cover" | "none" | "scale-down"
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
