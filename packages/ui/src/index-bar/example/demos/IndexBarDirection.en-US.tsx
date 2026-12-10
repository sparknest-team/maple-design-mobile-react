import { useState } from "react";

export default function ReadingDirectionIndex() {
  const [rtl, setRtl] = useState(false);

  return (
    <MpSpace direction="column" size={12}>
      <MpCheckbox checked={rtl} onValueChange={checked => setRtl(Boolean(checked))}>
        RTL
      </MpCheckbox>
      <div dir={rtl ? "rtl" : "ltr"} style={{ position: "relative", transform: "translateZ(0)" }}>
        <div style={{ height: 162, overflowY: "auto", border: "1px solid var(--mp-color-border-2)", borderRadius: 8 }}>
          <MpIndexBar sticky={false} renderAnchorName={index => <strong>{index}</strong>}>
            <MpIndexBar.Anchor index="A" />
            <p style={{ minHeight: 180, margin: 0, padding: "8px 12px" }}>Arrivals</p>
            <MpIndexBar.Anchor index="D" />
            <p style={{ minHeight: 180, margin: 0, padding: "8px 12px" }}>Departures</p>
          </MpIndexBar>
        </div>
      </div>
    </MpSpace>
  );
}
