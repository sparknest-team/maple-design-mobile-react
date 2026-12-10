import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";
import { enUS } from "@maple-design/ui-react/locale";

export default function SliderReadingDirection() {
  const [rtl, setRtl] = useState(false);
  const [limits, setLimits] = useState<SliderModelValue>([20, 60]);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpCheckbox checked={rtl} onValueChange={next => setRtl(next === true)}>RTL</MpCheckbox>
        <div dir={rtl ? "rtl" : "ltr"}>
          <MpSlider range value={limits} onValueChange={setLimits} step={10} showTicks showTooltip="always"
            ariaLabel={["Lower bound", "Upper bound"]} />
        </div>
        <output aria-live="polite">{String(limits)}</output>
      </div>
    </MpLocaleProvider>
  );
}
