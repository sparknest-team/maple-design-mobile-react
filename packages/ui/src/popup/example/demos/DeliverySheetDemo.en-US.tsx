import { useState } from "react";

export default function BasicPopup() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MpButton onClick={() => setOpen(true)}>Open popup</MpButton>
      <MpPopup open={open} onOpenChange={setOpen} aria-label="Popup">
        <div style={{ padding: 24 }}>
          <p>Basic popup content.</p>
          <MpButton onClick={() => setOpen(false)}>Close</MpButton>
        </div>
      </MpPopup>
    </>
  );
}
