import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

export default function TwoThumbs() {
  const [value, setValue] = useState<SliderModelValue>([24, 50]);
  return <MpSlider value={value} onValueChange={setValue} range onChange={next => console.log(next)} />;
}
