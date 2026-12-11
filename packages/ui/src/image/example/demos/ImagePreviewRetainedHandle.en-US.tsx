import { useRef, useState } from "react";
import type { ImagePreviewInstance } from "@maple-design/ui-react/image";

const picture = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160">' +
  '<rect width="240" height="160" fill="#4172c9"/></svg>',
);

export default function ImagePreviewRetainedHandle() {
  const preview = useRef<ImagePreviewInstance>(null);
  const previous = useRef<ImagePreviewInstance | null>(null);
  const [mounted, setMounted] = useState(true);
  const [saved, setSaved] = useState(false);
  const [requests, setRequests] = useState(0);
  const [open, setOpen] = useState(false);
  return (
    <section>
      <button type="button" disabled={!mounted || open} onClick={() => {
        previous.current = preview.current;
        setSaved(true);
        setMounted(false);
      }}>Save handle and unmount</button>{" "}
      <button type="button" disabled={!saved} onClick={() => previous.current?.open()}>Open with saved handle</button>{" "}
      <button type="button" disabled={mounted} onClick={() => setMounted(true)}>Mount preview</button>{" "}
      <button type="button" disabled={!mounted} onClick={() => preview.current?.open()}>Open current preview</button>
      <p><output>Visibility requests {requests}</output></p>
      {mounted && <MpImagePreview ref={preview} open={open} onOpenChange={value => {
        setRequests(count => count + 1);
        setOpen(value);
      }} src={picture} previewedImgProps={{ alt: "Blue preview image" }} />}
    </section>
  );
}
