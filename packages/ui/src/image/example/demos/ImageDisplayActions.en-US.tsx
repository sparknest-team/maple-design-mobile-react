import { useRef, useState } from "react";
import type { ImagePreviewInstance } from "@maple-design/ui-react/image";
import { enUS } from "@maple-design/ui-react/locale";

function mapImage(path: string, color: string) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#ecf4ef"/><path d="' +
    path + '" fill="none" stroke="' + color + '" stroke-width="8"/></svg>';
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

const maps = [
  mapImage("M36 140h90V46h158", "#276251"),
  mapImage("M36 50h62v75h184", "#325e9c"),
];

export default function ImageDisplayActions() {
  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}><Content /></MpLocaleProvider>;
}

function Content() {
  const preview = useRef<ImagePreviewInstance>(null);
  const [open, setOpen] = useState(false);
  const [groupOpen, setGroupOpen] = useState(false);
  const [status, setStatus] = useState("");

  return <section aria-label="Preview fullscreen and download">
    <MpButton size="sm" aria-expanded={open} onClick={() => { setStatus(""); setOpen(true); }}>
      Open a single route map
    </MpButton>{" "}
    <MpButton size="sm" aria-expanded={groupOpen} onClick={() => setGroupOpen(true)}>
      Open route maps for download
    </MpButton>
    <p role="status">{status}</p>
    <MpImagePreview ref={preview} src={maps[0]} open={open} onOpenChange={setOpen}
      previewedImgProps={{ alt: "Park route map for download" }}
      actionsLayout={["fullScreen", "download"]}
      actions={<MpImagePreviewAction name="Toggle fullscreen through the instance" onClick={async () => {
        try {
          const transition = preview.current?.toggleFullscreen();
          if (transition) {
            await transition;
            setStatus("Fullscreen state changed");
          } else {
            setStatus("Fullscreen is unavailable");
          }
        } catch {
          setStatus("Could not change fullscreen state");
        }
      }}>Toggle fullscreen</MpImagePreviewAction>} />
    <MpImagePreviewGroup images={maps} open={groupOpen} onOpenChange={setGroupOpen}
      previewedImgProps={{ alt: "Route map" }} actionsLayout={["fullScreen", "download"]} />
  </section>;
}
