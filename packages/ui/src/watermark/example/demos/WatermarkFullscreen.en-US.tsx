import { useState } from "react";

export default function WatermarkFullscreen() {
  const [fullscreen, setFullscreen] = useState(false);
  return (
    <MpWatermark
      content="Maple UI"
      fullscreen={fullscreen}
      zIndex={99}
      offset={[10, 10]}
    >
      <div style={{ width: "100%", height: 200 }}>
        <MpButton
          status="primary"
          onClick={() => setFullscreen((open) => !open)}
        >
          Toggle
        </MpButton>
      </div>
    </MpWatermark>
  );
}
