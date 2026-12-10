import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

const initial = ["22:00", "06:00"];

export default function OvernightRange() {
  const [range, setRange] = useState<TimeRangeModelValue>(initial);
  return (
    <MpSpace direction="column" size={12} style={{ width: "100%", maxWidth: 360 }}>
      <MpTimeRange value={range} onValueChange={setRange} format="HH:mm" inputEditable showNextDay clearable />
      <output aria-label="Overnight time range">{range === undefined ? "undefined" : JSON.stringify(range)}</output>
      <MpButton onClick={() => setRange(initial)}>Reset</MpButton>
    </MpSpace>
  );
}
