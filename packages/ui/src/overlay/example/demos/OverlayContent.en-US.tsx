import { useState } from "react";

export default function OverlayContent() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MpButton status="primary" block onClick={() => setOpen(true)}>Embedded content</MpButton>
      <MpOverlay open={open} onOpenChange={setOpen}>
        <div style={{ boxSizing: "content-box", padding: 24, lineHeight: "normal", width: 312, background: "var(--mp-sys-color-fill-default)", borderRadius: 28 }}>
          Click the backdrop or press Escape Close
        </div>
      </MpOverlay>
    </>
  );
}
