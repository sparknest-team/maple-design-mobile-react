import { useState } from "react";

export default function ResultCustom() {
  const [ready, setReady] = useState(false);
  return (
    <MpResult status="success" imageSize="64"
      icon={({size}) => <span aria-hidden="true" style={{ display: "grid", placeItems: "center", width: size, height: size,
        marginInline: "auto", border: "1px solid currentColor", borderRadius: "50%", fontSize: 32 }}>✓</span>}
      title={<h4 style={{ margin: 0 }}>Report generated</h4>}
      subtitle="The data is ready."
      extra={<button type="button" onClick={() => setReady(true)}>Show report summary</button>}>
      <output aria-live="polite">{ready && "Includes 12 shipment records"}</output>
    </MpResult>
  );
}
