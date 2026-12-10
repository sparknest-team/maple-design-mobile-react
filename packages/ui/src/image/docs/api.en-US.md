## Image API

Import `Image`, `ImagePreview` (or `Image.Preview`), `ImagePreviewGroup` (or `Image.PreviewGroup`), `previewImage` (or `Image.preview`), and related types from `@maple-design/ui-react/image`. The stylesheet is `@maple-design/ui-react/image/style`.

### Image Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | - | Thumbnail image source URL. |
| `previewSrc` | `string` | - | High-resolution source URL used when opening the preview viewer (falls back to `src`). |
| `fallbackSrc` | `string` | - | Fallback image URL displayed if `src` fails to load. |
| `alt` | `string` | - | Accessible alternative text for the image. |
| `width` | `string \| number` | - | Width of the image container. |
| `height` | `string \| number` | - | Height of the image container. |
| `objectFit` | `"fill" \| "contain" \| "cover" \| "none" \| "scale-down"` | `"fill"` | CSS `object-fit` mode. |
| `objectPosition` | `string` | `"50% 50%"` | Alignment of the image inside its box (CSS `object-position`). |
| `radius` | `string \| number` | `0` | Corner border radius. |
| `lazy` | `boolean` | `false` | Enables native lazy loading. |
| `title` | `string` | - | Caption bar title text. |
| `description` | `string` | - | Caption bar description text. |
| `loadDescription` | `string` | - | Caption text displayed while the image is loading. |
| `hideFooter` | `boolean \| "never"` | `false` | Hides the caption footer bar. |
| `footerPosition` | `"inner" \| "outer"` | `"inner"` | Renders the caption bar overlaid inside (`"inner"`) or below (`"outer"`) the image. |
| `footerClass` | `string` | - | Custom class name applied to the caption footer. |
| `showLoader` | `boolean` | `false` | Shows the built-in loading indicator while loading. |
| `ripple` | `boolean` | `false` | Enables ripple feedback on thumbnail activation. |
| `block` | `boolean` | `true` | Displays the wrapper as a block container. |
| `imgProps` | `ImgHTMLAttributes<HTMLImageElement>` | - | Native attributes forwarded to the thumbnail `<img>`. |
| `previewDisabled` | `boolean` | `false` | Disables opening the preview viewer on thumbnail click. |
| `open` | `boolean` | - | Controlled visibility of the hosted single-image preview. |
| `defaultOpen` | `boolean` | `false` | Initial visibility of the hosted preview in uncontrolled mode. |
| `popupContainer` | `string \| HTMLElement \| false` | `"body"` | Portal mount target for the preview overlay. |
| `previewedImgProps` | `ImgHTMLAttributes<HTMLImageElement>` | - | Native attributes forwarded to the previewed `<img>`. |
| `previewProps` | `Partial<ImagePreviewProps>` | - | Extra viewer options forwarded to the hosted `ImagePreview`. |

### Image Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `placeholder` | `ReactNode` | Custom placeholder content displayed while loading. |
| `loader` | `ReactNode` | Custom loading spinner node. |
| `error` | `ReactNode` | Custom error content displayed when loading fails. |
| `errorIcon` | `ReactNode` | Custom icon displayed in the error state. |
| `extra` | `ReactNode` | Trailing content inside the thumbnail caption bar. |
| `previewActions` | `ReactNode` | Custom toolbar actions forwarded to the hosted single-image preview. |

### Image Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fired when the hosted preview requests to open or close. |
| `onLoad` | `(event: SyntheticEvent<HTMLImageElement>) => void` | Fired when the thumbnail finishes loading. |
| `onError` | `(event: SyntheticEvent<HTMLImageElement>) => void` | Fired when the thumbnail fails to load. |

### Image Instance Methods

Access `ImageInstance` via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `showPreview` | `() => void` | Programmatically requests opening the image preview. |

### ImagePreview Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | - | Image URL displayed in the viewer. |
| `open` | `boolean` | - | Controlled visibility of the viewer. |
| `defaultOpen` | `boolean` | `false` | Initial visibility in uncontrolled mode. |
| `popupContainer` | `string \| HTMLElement \| false` | `"body"` | Portal mount target. |
| `interaction` | `"auto" \| "touch" \| "desktop"` | `"auto"` | Gesture and pointer interaction profile. |
| `showToolbar` | `boolean` | `true` | Renders the zoom/rotate action toolbar. |
| `actionsLayout` | `ImagePreviewActionName[]` | - | Selects and orders built-in toolbar actions. |
| `defaultScale` | `number` | `1` | Initial zoom scale factor. |
| `minScale` | `number` | `0.5` | Minimum zoom scale factor. |
| `maxScale` | `number` | `8` | Maximum zoom scale factor. |
| `scaleStep` | `number` | `0.5` | Zoom increment/decrement step. |
| `wheelZoom` | `boolean` | - | Enables mouse-wheel zooming. |
| `keyboard` | `boolean` | - | Enables keyboard viewer shortcuts. |
| `draggable` | `boolean` | `true` | Allows panning the preview image by dragging. |
| `keepDragOffset` | `boolean` | `false` | Retains drag pan offsets across zoom/transform changes. |
| `imagePreventDefault` | `boolean` | `false` | Prevents native browser image drag default behavior. |
| `closable` | `boolean` | `true` | Shows the close button. |
| `overlayClosable` | `boolean` | `true` | Requests closure when clicking the backdrop. |
| `escToClose` | `boolean` | `true` | Requests closure when `Escape` is pressed. |
| `lockScroll` | `boolean` | `true` | Locks background scrolling while open. |
| `previewedImgProps` | `ImgHTMLAttributes<HTMLImageElement>` | - | Native attributes forwarded to the preview `<img>`. |

### ImagePreview Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `image` | `(props: ImagePreviewImageSlotProps) => ReactNode` | Custom image stage renderer receiving transform state and `src`. |
| `actions` | `ReactNode` | Custom toolbar actions content. |
| `closeIcon` | `ReactNode` | Custom close button icon. |
| `overlay` | `ReactNode` | Custom backdrop overlay content. |
| `extra` | `ReactNode` | Custom extra overlay content inside the viewer. |

### ImagePreview Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Fired when the viewer requests a visibility change. |
| `onOpen` | `() => void` | Fired when the opening transition starts. |
| `onOpened` | `() => void` | Fired when the opening transition completes. |
| `onClose` | `() => void` | Fired when the closing transition starts. |
| `onClosed` | `() => void` | Fired when the closing transition completes. |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | Fired when `Escape` is pressed. |
| `onLongPress` | `() => void` | Fired on touch long-press on the previewed image. |

### ImagePreview Instance Methods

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

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` | `readonly string[]` | - | Explicit image URL array; when omitted, nested `Image` thumbnails register automatically. |
| `value` | `number` | - | Controlled active image number (1-based). |
| `defaultValue` | `number` | `1` | Initial uncontrolled active image number (1-based). |
| `loop` | `boolean` | `false` | Enables wraparound navigation between the first and last images. |

### ImagePreviewGroup Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Grouped `Image` thumbnails and layout content. |
| `indicator` | `(info: { imageNumber: number; length: number }) => ReactNode` | Custom indicator renderer receiving the 1-based `imageNumber` and total `length`. |
| `actions` | `(info: { url: string \| undefined }) => ReactNode` | Custom toolbar actions renderer receiving the active `url`. |
| `extra` | `(info: { url: string \| undefined }) => ReactNode` | Custom extra content renderer receiving the active `url`. |

### ImagePreviewGroup Event Callbacks

Each slide change invokes `onValueChange(next)` before `onChange(next, previous)`; across consecutive requests before a controlled `value` updates, `previous` tracks the prior requested index.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(imageNumber: number) => void` | Fired when the active 1-based image number updates. |
| `onChange` | `(imageNumber: number, previousImageNumber: number) => void` | Fired when switching images with the next and previous 1-based image numbers. |
| `onOpenChange` | `(open: boolean) => void` | Fired when the preview group requests to open or close. |
| `onLongPress` | `(imageNumber: number) => void` | Fired on long-press with the active 1-based image number. |

### ImagePreviewGroup Instance Methods

In addition to all `ImagePreviewInstance` methods, `ImagePreviewGroupInstance` exposes:

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `(imageNumber?: number) => void` | Opens the group viewer, optionally jumping to a 1-based `imageNumber`. |
| `prev` | `() => void` | Navigates to the previous image. |
| `next` | `() => void` | Navigates to the next image. |
| `to` | `(imageNumber: number) => void` | Jumps to the specified 1-based `imageNumber`. |

### Programmatic API

| Method | Signature | Description |
| --- | --- | --- |
| `previewImage` | `(options?: ImagePreviewOptions \| string \| readonly string[]) => ImagePreviewHandle \| undefined` | Opens a browser preview imperatively from a URL, URL array, or `ImagePreviewOptions` (supporting `src`, `images`, and group selection callbacks) and returns the `ImagePreviewGroupInstance` handle. |
| `Image.preview` | `(options?: ImagePreviewOptions \| string \| readonly string[]) => ImagePreviewHandle \| undefined` | Alias of `previewImage(options)`. |
