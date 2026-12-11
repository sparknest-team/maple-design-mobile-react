import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

export default function StepSize() {
  const [value, setValue] = useState<SliderModelValue>(25);
  return <MpSlider value={value} onValueChange={setValue} step={10} />;
}
