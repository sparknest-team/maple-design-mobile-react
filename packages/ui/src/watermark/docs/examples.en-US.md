Add text or image watermarks to a page or local region. The component responds to prop and theme changes automatically.

## Basic examples

### Text Watermark

The local demo exposes dark surface, visibility, and text controls. `font.color` uses translucent white on the dark surface and translucent black on the light surface. Text and color updates regenerate the watermark without intercepting pointer input on inner buttons; hiding and restoring keeps a single watermark layer.

<demo src="../example/demos/WatermarkText.en-US.tsx"></demo>

## Content and presentation

### Multiline Text

<demo src="../example/demos/WatermarkMultiline.en-US.tsx"></demo>

### Image Watermark

Local image failure uses an invalid data URL, triggers a `source="image"` error callback, and falls back to `FALLBACK 201` text. Activating Restore image restores the image while preserving error history and a single watermark layer.

<demo src="../example/demos/WatermarkFallback.en-US.tsx"></demo>

### Fullscreen

The fullscreen watermark covers the viewport without intercepting pointer input. Exiting returns it to the local container without moving child content. Repeated toggling does not accumulate layers, and unmounting removes the instance.

<demo src="../example/demos/WatermarkFullscreen.en-US.tsx"></demo>

## Customization and slots

### Watermark spacing, offset and rotation

Compare repetition gaps, origin offsets and rotation independently of image loading and fullscreen positioning.

<demo src="../example/demos/WatermarkGeometry.en-US.tsx"></demo>
