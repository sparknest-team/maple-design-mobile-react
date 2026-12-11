import { useState } from "react";

export default function Draggable() {
  const [open, setOpen] = useState(false);
  const [draggable, setDraggable] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  return (
    <>
      <MpButton onClick={() => setOpen(true)}>Open drag example</MpButton>
      <MpDialog open={open} onOpenChange={setOpen} draggable={draggable} fullscreen={fullscreen} title="Drag title"
        onKeyDown={event => {
          const key = event.key.toLowerCase();
          if (key === "d" || key === "f") {
            event.preventDefault();
            if (key === "d") setDraggable(value => !value);
            else setFullscreen(value => !value);
          }
        }}>
        <p>While dragging the title, press D Toggle dragging. Press F toggles full screen. Reopen after closing. Drag the title, press D to disable dragging or F for fullscreen, and reopen after closing.</p>
        <MpSpace wrap>
          <MpButton onClick={() => setDraggable(value => !value)}>{draggable ? "Disable drag" : "Enable drag"}</MpButton>
          <MpButton onClick={() => setFullscreen(value => !value)}>{fullscreen ? "Exit fullscreen" : "Fullscreen"}</MpButton>
        </MpSpace>
        <p role="status">{draggable ? "Drag enabled" : "Drag stopped"}</p>
      </MpDialog>
    </>
  );
}
