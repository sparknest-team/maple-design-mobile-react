import { useState } from "react";

export default function OverlayStyle() {
  const [open, setOpen] = useState(false);
  const [useClass, setUseClass] = useState(true);
  function show(withClass: boolean) {
    setUseClass(withClass);
    setOpen(true);
  }
  return (
    <>
      <style>{".mp-popup__overlay.popup-example-overlay { background-color: rgba(0, 0, 0, 0.3); }"}</style>
      <MpSpace direction="column" size={["3vmin", "4vmin"]}>
        <MpButton status="primary" block onClick={() => show(true)}>Overlay class</MpButton>
        <MpButton status="primary" block onClick={() => show(false)}>Overlay style</MpButton>
      </MpSpace>
      <MpPopup open={open} onOpenChange={setOpen} aria-label="Popup"
        overlayClass={useClass ? "popup-example-overlay" : undefined}
        overlayStyle={useClass ? undefined : { backgroundColor: "rgba(0, 0, 0, 0.3)" }}>
        <div style={{ width: 280, padding: 24 }}>Blue brushstrokes fade across the porcelain, Peonies decorate the vase, Incense drifts past the window, The brush pauses halfway across the paper.</div>
      </MpPopup>
    </>
  );
}
