import { useState } from "react";

const poem = "Blue brushstrokes fade across the porcelain, Peonies decorate the vase, Incense drifts past the window, The brush pauses halfway across the paper.";

export default function Placement() {
  const [center, setCenter] = useState(false);
  const [bottom, setBottom] = useState(false);
  const [top, setTop] = useState(false);
  const [left, setLeft] = useState(false);
  const [right, setRight] = useState(false);

  return (
    <>
      <MpSpace direction="column" size={["3vmin", "4vmin"]}>
        <MpButton status="primary" block onClick={() => setCenter(true)}>Open in center</MpButton>
        <MpButton status="primary" block onClick={() => setBottom(true)}>Open below</MpButton>
        <MpButton status="primary" block onClick={() => setTop(true)}>Open above</MpButton>
        <MpButton status="primary" block onClick={() => setLeft(true)}>Open on the left</MpButton>
        <MpButton status="primary" block onClick={() => setRight(true)}>Open on the right</MpButton>
      </MpSpace>
      <MpPopup open={center} onOpenChange={setCenter} aria-label="Center popup">
        <div style={{ width: 280, padding: 24 }}>{poem}</div>
      </MpPopup>
      <MpPopup open={bottom} onOpenChange={setBottom} placement="bottom" aria-label="Bottom popup">
        <div style={{ width: 280, padding: 24 }}>{poem}</div>
      </MpPopup>
      <MpPopup open={top} onOpenChange={setTop} placement="top" aria-label="Top popup">
        <div style={{ width: 280, padding: 24 }}>{poem}</div>
      </MpPopup>
      <MpPopup open={left} onOpenChange={setLeft} placement="left" aria-label="Left popup">
        <div style={{ width: 280, padding: 24 }}>{poem}</div>
      </MpPopup>
      <MpPopup open={right} onOpenChange={setRight} placement="right" aria-label="Right popup">
        <div style={{ width: 280, padding: 24 }}>{poem}</div>
      </MpPopup>
    </>
  );
}
