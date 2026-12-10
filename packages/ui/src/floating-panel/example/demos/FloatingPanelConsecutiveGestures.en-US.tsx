import { useState } from "react";

export default function FloatingPanelConsecutiveGestures() {
  const [heights, setHeights] = useState([100]);

  return (
    <section>
      <div style={{ position: "relative", height: 320, overflow: "hidden" }}>
        <MpFloatingPanel popupContainer={false} style={{ position: "absolute" }}
          defaultValue={100} anchors={[100, 300]} role="region" aria-label="Consecutive panel gestures"
          onHeightChange={height => setHeights(previous => [...previous, height])}>
          <p>Pickup details</p>
        </MpFloatingPanel>
      </div>
      <p>Settled heights <output>{heights.join(" → ")}</output></p>
    </section>
  );
}
