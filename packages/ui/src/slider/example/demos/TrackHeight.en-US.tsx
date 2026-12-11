import { useState } from "react";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

export default function TrackHeight() {
  const [value, setValue] = useState<SliderModelValue>([7, 64]);
  return <MpSlider value={value} onValueChange={setValue} trackHeight="1.5vmin" range />;
}
