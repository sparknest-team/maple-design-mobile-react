import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

export default function ControlledSliderLimits() {
  const [accepted, setAccepted] = useState<SliderModelValue>([20, 50]);
  const [proposed, setProposed] = useState<SliderModelValue>(null);
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div>
        <p>接受范围调整</p>
        <MpSlider range min={0} max={80} step={5} value={accepted} onValueChange={setAccepted}
          ariaLabel={["最低限值", "最高限值"]} showTooltip="always" />
        <output aria-live="polite">{String(accepted)}</output>
      </div>
      <div>
        <p>记录值提议，保留原范围</p>
        <MpSlider range min={0} max={80} step={5} value={[25, 45]} onValueChange={setProposed}
          ariaLabel={["固定最低限值", "固定最高限值"]} showTooltip="always" />
        <output aria-live="polite">{proposed === null ? "—" : String(proposed)}</output>
      </div>
    </div>
  );
}
