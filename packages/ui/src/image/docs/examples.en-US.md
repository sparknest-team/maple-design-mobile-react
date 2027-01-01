Single and grouped previews default to body-mounted viewport overlays. Only explicit `popupContainer={false}` renders inline and requires a positioned, sized parent. Only the active image's load/error settles its loading indicator; returning to a cached image does not leave the spinner visible.

Closing the preview, changing the image or changing looping cancels pending movement. Deactivation or unmounting stops movement; reactivation uses the current image.

## Basic examples

### Basic usage

Set `src` to render an image with preview enabled.

<demo src="../example/demos/ImageThumbnailDemo.en-US.tsx"></demo>

## Image presentation and states

### Fit mode

Use `objectFit` to control how the image fills its box.

<demo src="../example/demos/Fit.en-US.tsx"></demo>

### Captions and additional content

Compare caption and extra-content placement independently of previews, loading and failures.

<details>
<summary>Configuration details and limits</summary>

#### Caption

Use `title`, `description` and `footerPosition` to place the caption.

#### Extra footer

Use `extra` to add custom footer content.

</details>

<demo src="../example/demos/Caption.en-US.tsx"></demo>

### Error state

The example uses corrupt inline image data to exercise decode errors without requesting a missing HTTP resource.

Failed images show the default error state, or custom `error` content.

<demo src="../example/demos/ErrorState.en-US.tsx"></demo>

### Loading

Use `showLoader` for the default loading UI, or `loader` for a custom / progressive placeholder.

<demo src="../example/demos/Loading.en-US.tsx"></demo>

### Lazy load and fallback

`lazy` uses native `loading="lazy"`; `fallbackSrc` is used when loading fails. For private object storage (OSS / S3 presigned URLs), combine with `resolveUrl` for automatic single-retry refresh on 403 expiration or `IntersectionObserver`-driven on-demand signing of thumbnail, preview, and download URLs when initial `src` is omitted.

<demo src="../example/demos/LazyAndFallback.en-US.tsx"></demo>

## Preview entries and groups

### Disable preview

`previewDisabled` prevents opening preview on click.

<demo src="../example/demos/DisablePreview.en-US.tsx"></demo>

### Preview entry

Configure embedded preview with `previewSrc`, `open` / `onOpenChange` and `previewProps`.

<demo src="../example/demos/PreviewEntry.en-US.tsx"></demo>

### Single preview

`ImagePreview` takes a single `src` and handles zoom, rotate, drag and fullscreen.

<demo src="../example/demos/ImagePreviewDemo.en-US.tsx"></demo>

### Imperative preview

The imperative API returns the same handle for single and multiple images.

<demo src="../example/demos/Imperative.en-US.tsx"></demo>

### Use local paths

In `.tsx` files, relative string literals passed to component props are not automatically resolved as module requests, so import static image assets explicitly or resolve them via `import.meta.url`. Here is how common bundlers handle it.

#### Vite

Import the image asset directly as an ES module, or resolve it with `new URL(..., import.meta.url).href`:

```tsx
import logo from "../../assets/logo.png";

export function LocalImage() {
  return <MpImage src={logo} width={200} alt="Logo" />;
}
```

```tsx
const logoUrl = new URL("../../assets/logo.png", import.meta.url).href;

export default function LocalUrlImage() {
  return <MpImage src={logoUrl} width={200} alt="Logo" />;
}
```

#### Webpack

```tsx
import logo from "../../assets/logo.png";

export function WebpackLocalImage() {
  return <MpImage src={logo} width={200} alt="Logo" />;
}
```

### Preview group

`ImagePreviewGroup` collects child Image nodes and owns the shared preview state.

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Previous/next preview navigation, horizontal keys and swipes follow reading direction without reversing the value array. Direction changes cancel unfinished gestures while preserving the current image, zoom and rotation. Images and zoomed drag coordinates are not mirrored automatically. Image indices retain LTR numeric display.

<demo src="../example/demos/RegisteredGroup.en-US.tsx"></demo>

### Data-driven group

You can also pass `images` and open the preview with a button.

<demo src="../example/demos/ImageGalleryDemo.en-US.tsx"></demo>

## Preview customization and interaction

### Ripple and inline

`ripple` adds a click wave; set `block` to `false` to render inline.

<demo src="../example/demos/RippleInline.en-US.tsx"></demo>

### Close on overlay

Use `previewProps.overlayClosable` to close preview when clicking outside the image. Enabled on the left, disabled on the right. Clicking the image itself never closes it.

<demo src="../example/demos/OverlayClose.en-US.tsx"></demo>

### Keep footer on error

`hideFooter="never"` keeps the footer visible when loading fails.

<demo src="../example/demos/KeepFooter.en-US.tsx"></demo>

### Custom preview

The close icon, indicator and action area can all be customized.

<demo src="../example/demos/CustomPreview.en-US.tsx"></demo>

### Size, radius and position

`width` / `height`, `radius` and `objectPosition` control size, corners and crop position.

<demo src="../example/demos/Presentation.en-US.tsx"></demo>

### Popup container

Mount the preview into a specified node with `previewProps.popupContainer`.

<demo src="../example/demos/PopupContainer.en-US.tsx"></demo>

## Lifecycle

### PreviewGroup track lifecycle

<demo src="../example/demos/ImageGroupLifecycle.en-US.tsx"></demo>

Display images with captions, loading fallback and preview. Example groups match across frameworks.

### Preview Interaction Lifecycle

<demo src="../example/demos/ImageInteractionLifecycle.en-US.tsx"></demo>
