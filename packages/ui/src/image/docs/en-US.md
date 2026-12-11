# Image preview

- [Preview fullscreen and download](../example/demos/ImageDisplayActions.en-US.tsx)

- [Image preview gesture lifecycle](../example/demos/ImageInteractionLifecycle.en-US.tsx)
- [Preview group navigation and reordering](../example/demos/ImageGroupLifecycle.en-US.tsx)

Use the toolbar to zoom in, zoom out, or reset the map. Press Escape or use the close button to return. The example embeds its own image.

```tsx
import { useState } from "react";

const routeMap = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#e1f3ec"/><path d="M40 140h100V50h140" fill="none" stroke="#266050" stroke-width="8"/><g fill="#266050"><circle cx="40" cy="140" r="10"/><circle cx="280" cy="50" r="10"/></g></svg>'
);

export default function RoutePreview() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" aria-expanded={open} onClick={() => setOpen(true)}>
        Preview route map
      </button>
      <MpImagePreview
        src={routeMap}
        open={open}
        onOpenChange={setOpen}
        previewedImgProps={{ alt: "Route from the station to the park" }}
        actionsLayout={["zoomIn", "zoomOut", "originalSize"]}
      />
    </>
  );
}
```

## Trail map gallery

Use the arrows to move through the maps. The lake map button opens a separate preview through the service.

```tsx
import { useState } from "react";

function mapImage(line: string, color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160"><rect width="240" height="160" fill="#e6f4e8"/><path d="${line}" fill="none" stroke="${color}" stroke-width="8"/></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}
const maps = [
  mapImage("M30 125h85V35h95", "#276251"),
  mapImage("M30 40h65v65h115", "#325e9c"),
];

export default function TrailMaps() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" aria-expanded={open} onClick={() => setOpen(true)}>Open trail maps</button>
      <button type="button" onClick={() => MpImage.preview({ src: maps[1], previewedImgProps: { alt: "Lake trail" } })}>Preview the lake map</button>
      <MpImagePreviewGroup images={maps} open={open} onOpenChange={setOpen} loop
        indicator={({ imageNumber, length }) => <span className="mp-image-preview__indicator" dir="ltr">{imageNumber} / {length}</span>}
      />
    </>
  );
}
```

## Thumbnail and custom action

Open the swatch and use the color code button to inspect its color. Image props apply to the thumbnail. Use previewedImgProps for the enlarged image.

```tsx
import { useState } from "react";

const swatch = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#36765b"/></svg>'
);

export default function FabricSample() {
  const [details, setDetails] = useState(false);
  return (
    <MpImage src={swatch} width={120} height={80} footerPosition="outer"
      alt="Green fabric swatch"
      title="Forest green"
      previewedImgProps={{ alt: "Enlarged green fabric swatch" }}
      previewProps={{ actionsLayout: ["zoomIn"], extra: details && <output style={{ position: "absolute", top: 12, left: 12, background: "white", color: "black" }}>#36765b</output> }}
      previewActions={<MpImagePreviewAction name="Color code" aria-pressed={details} onClick={() => setDetails(!details)}>
        Color code
      </MpImagePreviewAction>}
    />
  );
}
```

## State and instance methods

| Entry | Usage |
| --- | --- |
| Image | Use `previewSrc` for a separate high-resolution source and `fallbackSrc` when the thumbnail fails. A ref exposes `showPreview()`. |
| ImagePreview | Use `open` with `onOpenChange` for controlled visibility or `defaultOpen` for local state. The ref exposes open, close, reset, zoomTo, zoomIn, zoomOut, rotateLeft, rotateRight and toggleFullscreen. |
| ImagePreviewGroup | Supply `images` or register nested Image components. The first image is number 1. Use `value` with `onChange(next, previous)` for controlled selection. Its ref also provides prev, next and to. |
| Image.preview | Accepts a URL, URL array or options object. It returns a handle in the browser. Opening another preview retires the previous handle. The service exposes close, setDefaultOptions and resetDefaultOptions. |

See [all image examples](examples.en-US.md) for thumbnail state, preview controls, groups, and lifecycle.

[API reference](api.en-US.md)
