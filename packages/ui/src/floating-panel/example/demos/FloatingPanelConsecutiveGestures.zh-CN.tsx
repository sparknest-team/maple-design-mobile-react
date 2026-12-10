import { useState } from "react";

export default function FloatingPanelConsecutiveGestures() {
  const [heights, setHeights] = useState([100]);

  return (
    <section>
      <div style={{ position: "relative", height: 320, overflow: "hidden" }}>
        <MpFloatingPanel popupContainer={false} style={{ position: "absolute" }}
          defaultValue={100} anchors={[100, 300]} role="region" aria-label="连续拖动面板"
          onHeightChange={height => setHeights(previous => [...previous, height])}>
          <p>取件详情</p>
        </MpFloatingPanel>
      </div>
      <p>停靠高度 <output>{heights.join(" → ")}</output></p>
    </section>
  );
}
