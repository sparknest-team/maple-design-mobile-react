import { useState } from "react";

export default function GreenhouseTemperature() {
  const [limits, setLimits] = useState<[number, number]>([18, 28]);
  return <section>
    <h3>温室温度范围</h3>
    <div style={{ height: 240, paddingInline: 48, marginBlock: 24 }}>
      <MpSlider orientation="vertical" range min={10} max={40} step={1}
        ariaLabel={["最低温度", "最高温度"]} value={limits}
        onValueChange={next => { if (Array.isArray(next) && next.length === 2) setLimits(next); }}
        showTicks marks={{ 10: "10 °C", 25: "25 °C", 40: "40 °C" }}
        showTooltip="always" formatTooltip={value => value + " °C"} />
    </div>
    <output>设定范围： {limits[0]}–{limits[1]} °C</output>
  </section>;
}
