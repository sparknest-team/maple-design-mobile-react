import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

export default function TrackColors() {
  const [value, setValue] = useState<SliderModelValue>(20);
  return <MpSlider value={value} onValueChange={setValue} labelColor="purple" activeColor="#e0732c" trackColor="#3a68b4"
    thumbColor="#e25241" labelTextColor="#ededed" />;
}
