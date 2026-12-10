import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function Events() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MpButton status="primary" block onClick={() => setOpen(true)}>Register event</MpButton>
      <MpPopup open={open} onOpenChange={setOpen} aria-label="Popup"
        onOpen={() => Message.info("open")} onOpened={() => Message.success("opened")}
        onClose={() => Message.warning("close")} onClosed={() => Message.error("closed")}>
        <div style={{ width: 280, padding: 24 }}>Blue brushstrokes fade across the porcelain, Peonies decorate the vase, Incense drifts past the window, The brush pauses halfway across the paper.</div>
      </MpPopup>
    </>
  );
}
