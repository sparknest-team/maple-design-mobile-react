import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

const sectionStyle = { minWidth: 0, maxWidth: "100%" };
const headingStyle = { margin: "0 0 12px", fontSize: 14 };

export default function ThumbLabels() {
  const [pair, setPair] = useState<SliderModelValue>([5, 38]);
  const [hidden, setHidden] = useState<SliderModelValue>(20);
  const [automatic, setAutomatic] = useState<SliderModelValue>(70);
  const [always, setAlways] = useState<SliderModelValue>(50);
  return <div style={{ ...sectionStyle, display: "grid", gap: 24 }}>
    <section style={sectionStyle} data-comparison-scene="custom-btn">
      <h4 style={headingStyle}>custom-btn</h4>
      <MpSlider value={pair} onValueChange={setPair} range activeColor="#52af77"
        renderButton={({ currentValue }) => <div style={{
          boxSizing: "content-box", width: 24, height: 24, border: "1px solid #52af77",
          color: "#52af77", margin: "0 -12px", display: "flex", alignItems: "center",
          justifyContent: "center", borderRadius: "50%", fontSize: 12, backgroundColor: "#fff",
        }}>{currentValue}</div>} />
    </section>
    <section style={sectionStyle} data-comparison-scene="show-label">
      <h4 style={headingStyle}>show-label</h4>
      <MpSlider value={hidden} onValueChange={setHidden} showTooltip={false} />
      <MpSlider value={automatic} onValueChange={setAutomatic} />
      <MpSlider value={always} onValueChange={setAlways} showTooltip="always" />
    </section>
  </div>;
}
