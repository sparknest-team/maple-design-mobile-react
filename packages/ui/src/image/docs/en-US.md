# Image preview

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
      <MpButton aria-expanded={open} onClick={() => setOpen(true)}>
        Preview route map
      </MpButton>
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
      <MpButton aria-expanded={open} onClick={() => setOpen(true)}>Open trail maps</MpButton>
      <MpButton onClick={() => MpImage.preview({ src: maps[1], previewedImgProps: { alt: "Lake trail" } })}>Preview the lake map</MpButton>
      <MpImagePreviewGroup images={maps} open={open} onOpenChange={setOpen} loop
        indicator={({ index, length }) => <span className="mp-image-preview__indicator" dir="ltr">{index + 1} / {length}</span>}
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

## Dynamic presigned URLs and download guards

For private object storage (OSS / S3 / MinIO temporary presigned URLs), keep `src` and `previewSrc` as plain strings. An initial short-lived URL renders immediately with zero extra requests, resolved preview URLs are reused across repeated close/reopen cycles, and a single automatic `resolveUrl` refresh runs only if loading fails (such as an expired 403 signature); omitting initial `src` (`fileKey`-only records) resolves URLs on demand by `action` (`"thumbnail"`, `"preview"`, or `"download"`, deferring thumbnails until `IntersectionObserver` enters the viewport when `lazy` is enabled).

For the preview toolbar's built-in download button, `beforeDownload` supports async `Promise` permission checks or custom `fetch + Blob` / hybrid `JSBridge` handoff (returning `false` cancels built-in `<a>` download and suppresses `onDownload`, while automatically locking the button against duplicate clicks while pending). Completed built-in downloads emit the pure post-action `onDownload` callback for lossless analytics. Note that browsers ignore `<a download>` on cross-origin image URLs without `Content-Disposition: attachment`; use `beforeDownload` (`fetch -> Blob -> return false`) when saving cross-origin images locally.

## State and instance methods

| Entry | Usage |
| --- | --- |
| Image | Use `previewSrc` for a separate high-resolution source, `fallbackSrc` when the thumbnail fails, and `resolveUrl` / `beforeDownload` / `onDownload` for presigned URLs and download guards (automatically bridged to hosted previews). A ref exposes `showPreview()`. |
| ImagePreview | Use `open` with `onOpenChange` for controlled visibility or `defaultOpen` for local state; supports `resolveUrl`, `beforeDownload`, and `onDownload`. The ref exposes open, close, reset, zoomTo, zoomIn, zoomOut, rotateLeft, rotateRight and toggleFullscreen. |
| ImagePreviewGroup | Supply `images` or register nested Image components. The first image is at index 0; `actions` / `extra` slots and `resolveUrl` / `beforeDownload` / `onDownload` receive the 0-based `index`. Use `value` with `onChange(next, previous)` for controlled selection. Its ref also provides prev, next and to. |
| Image.preview | Accepts a URL, URL array or options object (adapting `index: 0` for single-image `resolveUrl` / `beforeDownload` / `onDownload`). It returns a handle in the browser. Opening another preview retires the previous handle. The service exposes close, setDefaultOptions and resetDefaultOptions. |

See [all image examples](examples.en-US.md) for thumbnail state, preview controls, groups, and lifecycle.

[API reference](api.en-US.md)
