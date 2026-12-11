import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

export default function DecimalSliderGrid() {
  const [ratio, setRatio] = useState<SliderModelValue>(0.1);
  return (
    <div style={{ paddingInline: 12 }}>
      <MpSlider min="0" max="0.3" step="0.1" showTicks showInput
        marks={{ 0: "0", 0.1: "0.1", 0.2: "0.2", 0.3: "0.3" }}
        ariaLabel="配比" value={ratio} onValueChange={setRatio}
        formatTooltip={amount => amount.toFixed(1)} />
      <output aria-live="polite">配比: {ratio === null ? "—" : String(ratio)}</output>
    </div>
  );
}
