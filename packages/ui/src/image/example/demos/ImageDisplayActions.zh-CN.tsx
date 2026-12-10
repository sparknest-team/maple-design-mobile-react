import { useRef, useState } from "react";
import type { ImagePreviewInstance } from "@maple-design/ui-react/image";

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
  const preview = useRef<ImagePreviewInstance>(null);
  const [open, setOpen] = useState(false);
  const [groupOpen, setGroupOpen] = useState(false);
  const [status, setStatus] = useState("");

  return <section aria-label="预览全屏与下载">
    <button type="button" aria-expanded={open} onClick={() => { setStatus(""); setOpen(true); }}>
      打开单张路线图
    </button>{" "}
    <button type="button" aria-expanded={groupOpen} onClick={() => setGroupOpen(true)}>
      打开路线图组
    </button>
    <p role="status">{status}</p>
    <MpImagePreview ref={preview} src={maps[0]} open={open} onOpenChange={setOpen}
      previewedImgProps={{ alt: "公园路线图" }}
      actionsLayout={["fullScreen", "download"]}
      actions={<MpImagePreviewAction name="通过实例切换全屏" onClick={async () => {
        try {
          const transition = preview.current?.toggleFullscreen();
          if (transition) {
            await transition;
            setStatus("已切换全屏状态");
          } else {
            setStatus("浏览器不支持全屏");
          }
        } catch {
          setStatus("无法切换全屏");
        }
      }}>切换全屏</MpImagePreviewAction>} />
    <MpImagePreviewGroup images={maps} open={groupOpen} onOpenChange={setGroupOpen}
      previewedImgProps={{ alt: "路线图" }} actionsLayout={["fullScreen", "download"]} />
  </section>;
}
