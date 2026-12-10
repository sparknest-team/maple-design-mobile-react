import { useState } from "react";

export default function GreenhouseTemperature() {
  const [limits, setLimits] = useState<[number, number]>([18, 28]);
  return <section>
    <h3>Greenhouse temperature range</h3>
    <div style={{ height: 240, paddingInline: 48, marginBlock: 24 }}>
      <MpSlider orientation="vertical" range min={10} max={40} step={1}
        ariaLabel={["Minimum temperature", "Maximum temperature"]} value={limits}
        onValueChange={next => { if (Array.isArray(next) && next.length === 2) setLimits(next); }}
        showTicks marks={{ 10: "10 °C", 25: "25 °C", 40: "40 °C" }}
        showTooltip="always" formatTooltip={value => value + " °C"} />
    </div>
    <output>Selected range: {limits[0]}–{limits[1]} °C</output>
  </section>;
}
