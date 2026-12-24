import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function QuarterRange() {
  const [grouping, setGrouping] = useState<"part" | "endpoint">("part");
  const [quarters, setQuarters] = useState<CalendarSelection>(["2026-01", "2026-07"]);

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: 12, maxWidth: "100%" }}>
      <MpRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="Quarter selection mode"
        value={grouping}
        options={[
          { label: "By endpoint", value: "endpoint" },
          { label: "Paired wheels", value: "part" },
        ]}
        onValueChange={next => {
          if (next === "endpoint" || next === "part") setGrouping(next);
        }}
      />
      <MpDateRange
        editMode="popup"
        aria-label="Quarter range"
        value={quarters}
        onValueChange={setQuarters}
        type="quarter"
        rangeGrouping={grouping}
      />
      <MpDateRangePicker
        disableConfirm={false}
        value={quarters}
        onValueChange={setQuarters}
        type="quarter"
        rangeGrouping={grouping}
        renderExtra={() => <small>Reports use calendar quarters.</small>}
      />
    </div>
  );
}
