import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeExample() {
  const [grouping, setGrouping] = useState<"endpoint" | "part">("endpoint");
  const [range, setRange] = useState<CalendarSelection>(["2026-12-02 09:00:00", "2026-12-05 18:00:00"]);

  return (
    <MpSpace direction="column">
      <MpSpace role="group" aria-label="Date-time range grouping">
        <MpButton aria-pressed={grouping === "endpoint"} onClick={() => setGrouping("endpoint")}>By endpoint</MpButton>
        <MpButton aria-pressed={grouping === "part"} onClick={() => setGrouping("part")}>By date and time</MpButton>
      </MpSpace>
      <MpDateRange editMode="popup" aria-label="Date-time range" value={range} onValueChange={setRange} showTime rangeGrouping={grouping} />
    </MpSpace>
  );
}
