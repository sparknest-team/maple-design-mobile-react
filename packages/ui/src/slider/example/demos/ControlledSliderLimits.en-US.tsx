import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";
import { enUS } from "@maple-design/ui-react/locale";

export default function ControlledSliderLimits() {
  const [accepted, setAccepted] = useState<SliderModelValue>([20, 50]);
  const [proposed, setProposed] = useState<SliderModelValue>(null);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 16 }}>
        <div>
          <p>Accept range changes</p>
          <MpSlider range min={0} max={80} step={5} value={accepted} onValueChange={setAccepted}
            ariaLabel={["Lower limit", "Upper limit"]} showTooltip="always" />
          <output aria-live="polite">{String(accepted)}</output>
        </div>
        <div>
          <p>Record proposals and keep the original range</p>
          <MpSlider range min={0} max={80} step={5} value={[25, 45]} onValueChange={setProposed}
            ariaLabel={["Fixed lower limit", "Fixed upper limit"]} showTooltip="always" />
          <output aria-live="polite">{proposed === null ? "—" : String(proposed)}</output>
        </div>
      </div>
    </MpLocaleProvider>
  );
}
