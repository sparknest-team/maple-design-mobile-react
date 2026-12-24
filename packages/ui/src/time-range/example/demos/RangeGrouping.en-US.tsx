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
      <MpRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="Range selection mode"
        value={grouping}
        options={[
          { label: "By endpoint", value: "endpoint" },
          { label: "Paired time columns", value: "part" },
        ]}
        onValueChange={next => {
          if (next === "endpoint" || next === "part") setGrouping(next);
        }}
      />
      <MpTimeRange value={times} onValueChange={handleChange} rangeGrouping={grouping} />
      <MpTimeRangePicker value={times} onValueChange={setTimes} rangeGrouping={grouping} />
    </div>
  );
}
