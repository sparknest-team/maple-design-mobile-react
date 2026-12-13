import { useState } from "react";

export default function GroupLayout() {
  const [vertical, setVertical] = useState(false);
  const [buttons, setButtons] = useState(true);
  return <div style={{ display: "grid", gap: 12 }}>
    <MpCheckbox checked={vertical} onValueChange={next => setVertical(next === true)}>Vertical layout</MpCheckbox>
    <MpCheckbox checked={buttons} onValueChange={next => setButtons(next === true)}>Capsule appearance</MpCheckbox>
    <MpRadio.Group aria-label="Shipping speed" orientation={vertical ? "vertical" : "horizontal"}
      variant={buttons ? "capsule" : "default"} defaultValue="standard">
      <MpRadio value="standard">Standard</MpRadio>
      <MpRadio value="express">Express</MpRadio>
    </MpRadio.Group>
  </div>;
}
