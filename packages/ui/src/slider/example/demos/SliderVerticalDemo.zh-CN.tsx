import { useState } from "react";

export default function SliderVerticalDemo() {
  const [value, setValue] = useState(50);
  const [pair, setPair] = useState<[number, number]>([7, 64]);
  return <section style={{ display: "flex", flexDirection: "column", gap: 16 }}>
    <MpSpace justify="space-around">
      <div style={{ height: 300 }}>
        <MpSlider orientation="vertical" aria-label="垂直滑块数值" value={value}
          onValueChange={next => { if (typeof next === "number") setValue(next); }} />
      </div>
      <div style={{ height: 300 }}>
        <MpSlider orientation="vertical" range showTooltip="always" ariaLabel={["垂直范围最小值", "垂直范围最大值"]}
          value={pair} onValueChange={next => { if (Array.isArray(next) && next.length === 2) setPair(next); }} />
      </div>
    </MpSpace>
    <output aria-label="垂直滑块选值">{value} / {pair[0]}–{pair[1]}</output>
  </section>;
}
