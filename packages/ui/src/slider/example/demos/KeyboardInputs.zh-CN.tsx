import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

const marks = { 0: "0", 25: "25", 50: "50", 75: "75", 100: "100" };

export default function KeyboardInputs() {
  const [volume, setVolume] = useState<SliderModelValue>(30);
  const [pair, setPair] = useState<SliderModelValue>([20, 80]);
  return <MpSpace direction="column" size="32px" style={{ padding: "24px 12px" }}>
    <MpSlider value={volume} onValueChange={setVolume} step={5} marks={marks}
      showTicks showInput aria-label="音量" />
    <MpSlider value={pair} onValueChange={setPair} range showInput ariaLabel={["最小值", "最大值"]}
      formatTooltip={value => value + "%"} />
  </MpSpace>;
}
