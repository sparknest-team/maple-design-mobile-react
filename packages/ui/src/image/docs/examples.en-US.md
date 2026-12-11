## Basic examples

### Basic usage

<demo src="../example/demos/ImageThumbnailDemo.en-US.tsx"></demo>

## Image presentation and states

### Fit mode

<demo src="../example/demos/Fit.en-US.tsx"></demo>

### Captions and additional content

<demo src="../example/demos/Caption.en-US.tsx"></demo>

### Error state

<demo src="../example/demos/ErrorState.en-US.tsx"></demo>

### Loading

<demo src="../example/demos/Loading.en-US.tsx"></demo>

### Lazy load and fallback

The browser schedules lazy image loading. A failed source falls back once.

<demo src="../example/demos/LazyAndFallback.en-US.tsx"></demo>

## Preview entries and groups

### Disable preview

<demo src="../example/demos/DisablePreview.en-US.tsx"></demo>

### Preview entry

<demo src="../example/demos/PreviewEntry.en-US.tsx"></demo>

### Single preview

<demo src="../example/demos/ImagePreviewDemo.en-US.tsx"></demo>

### Imperative preview

<demo src="../example/demos/Imperative.en-US.tsx"></demo>

### Use local paths

Pass an imported asset URL or a path from the public directory to src. This example also accepts a local image through the file picker.

<demo src="../example/demos/LocalSource.en-US.tsx"></demo>

### Preview group

The group numbers its child images in order. Click the second thumbnail to start at image 2.

<demo src="../example/demos/RegisteredGroup.en-US.tsx"></demo>

### Data-driven group

Pass a URL list through images. Image numbering starts at 1.

<demo src="../example/demos/ImageGalleryDemo.en-US.tsx"></demo>

## Preview customization and interaction

### Ripple and inline

<demo src="../example/demos/RippleInline.en-US.tsx"></demo>

### Close on overlay

<demo src="../example/demos/OverlayClose.en-US.tsx"></demo>

### Keep footer on error

<demo src="../example/demos/KeepFooter.en-US.tsx"></demo>

### Custom preview

<demo src="../example/demos/CustomPreview.en-US.tsx"></demo>

### Fullscreen and download

<demo src="../example/demos/ImageDisplayActions.en-US.tsx"></demo>

### Size, radius and position

<demo src="../example/demos/Presentation.en-US.tsx"></demo>

### Popup container

The preview mounts inside the example's container.

<demo src="../example/demos/PopupContainer.en-US.tsx"></demo>

## Lifecycle

### PreviewGroup track lifecycle

<demo src="../example/demos/ImageGroupLifecycle.en-US.tsx"></demo>

### Preview Interaction Lifecycle

<demo src="../example/demos/ImageInteractionLifecycle.en-US.tsx"></demo>

## Retained handles

### Call a preview handle after unmount

Save the handle and unmount the preview. Opening with the saved handle leaves the request count at zero. Mount and open a new preview to send a request.

<demo src="../example/demos/ImagePreviewRetainedHandle.en-US.tsx"></demo>
