import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeExample() {
  const [grouping, setGrouping] = useState<"endpoint" | "part">("endpoint");
  const [range, setRange] = useState<CalendarSelection>(["2026-12-02 09:00:00", "2026-12-05 18:00:00"]);

  return (
    <MpSpace direction="column">
      <MpRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="Range selection mode"
        value={grouping}
        options={[
          { label: "By endpoint", value: "endpoint" },
          { label: "By date and time", value: "part" },
        ]}
        onValueChange={next => {
          if (next === "endpoint" || next === "part") setGrouping(next);
        }}
      />
      <MpDateRange
        editMode="popup"
        aria-label="Date-time range"
        value={range}
        onValueChange={setRange}
        showTime
        rangeGrouping={grouping}
      />
    </MpSpace>
  );
}
