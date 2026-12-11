import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";
import { enUS } from "@maple-design/ui-react/locale";

export default function CustomSliderBounds() {
  const [temperature, setTemperature] = useState<SliderModelValue>([-5, 25]);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpSlider range min={-20} max={40} step={5} value={temperature} onValueChange={setTemperature}
          ariaLabel={["Low alarm", "High alarm"]} showInput
          marks={{ [-20]: "-20 °C", 10: "10 °C", 40: "40 °C" }} showTooltip="always" formatTooltip={n => n + " °C"} />
        <output aria-live="polite">{String(temperature)}</output>
      </div>
    </MpLocaleProvider>
  );
}
