import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

export default function SharedHandles() {
  const [value, setValue] = useState<SliderModelValue>(45);
  return <MpSpace direction="column" size="36px" style={{ padding: "32px 12px" }}>
    <MpSlider value={value} onValueChange={setValue} showTooltip="always" aria-label="Always visible" />
    <MpSlider value={value} onValueChange={setValue} showTooltip={false} aria-label="Custom size"
      activeColor="#722ed1" thumbColor="#f4edff" trackHeight={8} thumbSize={24} />
    <MpSlider value={value} onValueChange={setValue} aria-label="Custom handle"
      renderButton={({ currentValue }) => <span style={{
        display: "flex", alignItems: "center", justifyContent: "center", width: 28, height: 28,
        border: "1px solid currentColor", borderRadius: "50%", background: "white",
        transform: "translate(-6px, -6px)", boxSizing: "content-box",
      }}>{currentValue}</span>} />
  </MpSpace>;
}
