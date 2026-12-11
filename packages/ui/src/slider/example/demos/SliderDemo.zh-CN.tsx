import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

export default function SliderDemo() {
  const [value, setValue] = useState<SliderModelValue>(3);
  return <MpSlider value={value} onValueChange={setValue} />;
}
