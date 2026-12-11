import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function RangeGrouping() {
  const [grouping, setGrouping] = useState<"endpoint" | "part">("part");
  const [times, setTimes] = useState<string[]>(["09:00:00", "18:00:00"]);

  function handleChange(next: TimeRangeModelValue) {
    if (Array.isArray(next)) setTimes(next.map(String));
  }

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: 12, maxWidth: "100%" }}>
      <MpSpace size={8}>
        <MpButton
          size="sm"
          variant={grouping === "endpoint" ? "tonal" : "text"}
          aria-pressed={grouping === "endpoint"}
          onClick={() => setGrouping("endpoint")}
        >
          By endpoint
        </MpButton>
        <MpButton
          size="sm"
          variant={grouping === "part" ? "tonal" : "text"}
          aria-pressed={grouping === "part"}
          onClick={() => setGrouping("part")}
        >
          Paired time columns
        </MpButton>
      </MpSpace>
      <MpTimeRange value={times} onValueChange={handleChange} rangeGrouping={grouping} />
      <MpTimeRangePicker value={times} onValueChange={setTimes} rangeGrouping={grouping} />
    </div>
  );
}
