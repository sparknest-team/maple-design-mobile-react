import { useState } from "react";
import type { PopupPlacement } from "@maple-design/ui-react/popup";

export default function Placement() {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<PopupPlacement>("center");
  function show(next: PopupPlacement) {
    setPlacement(next);
    setOpen(true);
  }
  return (
    <>
      <MpSpace direction="column" size={["3vmin", "4vmin"]}>
        <MpButton status="primary" block onClick={() => show("center")}>Open in center</MpButton>
        <MpButton status="primary" block onClick={() => show("bottom")}>Open below</MpButton>
        <MpButton status="primary" block onClick={() => show("top")}>Open above</MpButton>
        <MpButton status="primary" block onClick={() => show("left")}>Open on the left</MpButton>
        <MpButton status="primary" block onClick={() => show("right")}>Open on the right</MpButton>
      </MpSpace>
      <MpPopup open={open} onOpenChange={setOpen} placement={placement} aria-label="Popup">
        <div style={{ width: 280, padding: 24 }}>Blue brushstrokes fade across the porcelain, Peonies decorate the vase, Incense drifts past the window, The brush pauses halfway across the paper.</div>
      </MpPopup>
    </>
  );
}
