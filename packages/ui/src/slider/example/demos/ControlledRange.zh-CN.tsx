import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

export default function ControlledRange() {
  const [accepted, setAccepted] = useState<SliderModelValue>([30, 70]);
  const [proposed, setProposed] = useState<SliderModelValue>(50);
  return <MpSpace direction="column" size="28px" style={{ padding: "24px 12px" }}>
    <MpSlider value={accepted} onValueChange={setAccepted} range showTooltip="always" ariaLabel={["最小值", "最大值"]} />
    <MpSlider value={50} onValueChange={setProposed} aria-label="受控模式拒绝更新" />
    <output>{String(proposed)}</output>
    <MpSlider defaultValue={40} readOnly aria-label="只读" />
    <MpSlider defaultValue={40} disabled aria-label="禁用" />
  </MpSpace>;
}
