import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function TimeRangeExample() {
  const [range, setRange] = useState<TimeRangeModelValue>([]);
  return (
    <MpSpace direction="column" size="lg">
      <MpTimeRange value={range} onValueChange={setRange} format="HH:mm" placeholder="Select a time range" clearable />
    </MpSpace>
  );
}
