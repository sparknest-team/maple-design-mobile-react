import { useState, type CSSProperties } from "react";

export default function Motion() {
  const [open, setOpen] = useState(false);
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  return (
    <>
      <MpButton block onClick={() => setOpen(true)}>600ms / linear Popup</MpButton>
      <div ref={setHost} style={{
        "--mp-popup-transition-duration": "600ms",
        "--mp-popup-transition-timing-function": "linear",
      } as CSSProperties} />
      {host && <MpPopup open={open} onOpenChange={setOpen} popupContainer={host} unmountOnClose aria-label="Popup">
        <div style={{ padding: 24, maxWidth: 280 }}>
          <p>Content, backdrop and outer fade share these tokens.</p>
          <MpButton onClick={() => setOpen(false)}>Close after transition</MpButton>
        </div>
      </MpPopup>}
    </>
  );
}
