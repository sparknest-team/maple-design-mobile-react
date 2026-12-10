import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

export default function CustomSliderBounds() {
  const [temperature, setTemperature] = useState<SliderModelValue>([-5, 25]);
  return (
    <div>
      <MpSlider range min={-20} max={40} step={5} value={temperature} onValueChange={setTemperature}
        ariaLabel={["报警下限", "报警上限"]} showInput
        marks={{ [-20]: "-20 °C", 10: "10 °C", 40: "40 °C" }} showTooltip="always" formatTooltip={n => n + " °C"} />
      <output aria-live="polite">{String(temperature)}</output>
    </div>
  );
}
