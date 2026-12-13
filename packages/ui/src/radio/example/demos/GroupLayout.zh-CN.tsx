import { useState } from "react";

export default function GroupLayout() {
  const [vertical, setVertical] = useState(false);
  const [buttons, setButtons] = useState(true);
  return <div style={{ display: "grid", gap: 12 }}>
    <MpCheckbox checked={vertical} onValueChange={next => setVertical(next === true)}>垂直布局</MpCheckbox>
    <MpCheckbox checked={buttons} onValueChange={next => setButtons(next === true)}>胶囊分段外观</MpCheckbox>
    <MpRadio.Group aria-label="配送速度" orientation={vertical ? "vertical" : "horizontal"}
      variant={buttons ? "capsule" : "default"} defaultValue="standard">
      <MpRadio value="standard">标准</MpRadio>
      <MpRadio value="express">加急</MpRadio>
    </MpRadio.Group>
  </div>;
}
