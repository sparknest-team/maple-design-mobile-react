import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

export default function Bounds() {
  const [value, setValue] = useState<SliderModelValue>(0);
  return <MpSlider value={value} onValueChange={setValue} min={-50} max={210} showTooltip="always" />;
}
