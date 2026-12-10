import { useState } from "react";

export default function PaperLive() {
  const [bordered, setBordered] = useState(false);
  const [round, setRound] = useState(false);
  const [explicitRadius, setExplicitRadius] = useState(false);
  const [elevated, setElevated] = useState(false);
  const [clicks, setClicks] = useState(0);
  return (
    <section>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <MpCheckbox
          editMode="direct"
          checked={bordered}
          onValueChange={(next) => setBordered(next === true)}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
        >
          Paper border
        </MpCheckbox>
        <MpCheckbox
          editMode="direct"
          checked={round}
          onValueChange={(next) => setRound(next === true)}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
        >
          Round paper
        </MpCheckbox>
        <MpCheckbox
          editMode="direct"
          checked={explicitRadius}
          onValueChange={(next) => setExplicitRadius(next === true)}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
        >
          Explicit radius
        </MpCheckbox>
        <MpCheckbox
          editMode="direct"
          checked={elevated}
          onValueChange={(next) => setElevated(next === true)}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
        >
          Paper shadow
        </MpCheckbox>
      </div>
      <p role="status">Surface clicks: {clicks}</p>
      <MpPaper
        bordered={bordered}
        round={round}
        radius={explicitRadius ? "12" : undefined}
        elevation={elevated ? 2 : false}
        width="160"
        height={100}
        style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
        onClick={() => setClicks((value) => value + 1)}
      >
        <MpButton htmlType="button">Surface action</MpButton>
      </MpPaper>
    </section>
  );
}
