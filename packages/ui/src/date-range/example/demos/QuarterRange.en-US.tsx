import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function QuarterRange() {
  const [grouping, setGrouping] = useState<"part" | "endpoint">("part");
  const [quarters, setQuarters] = useState<CalendarSelection>(["2026-01", "2026-07"]);
  const range = {
    type: "quarter" as const,
    rangeGrouping: grouping,
    value: quarters,
    onValueChange: setQuarters,
    disableConfirm: false,
  };

  return (
    <section>
      <MpSpace role="group" aria-label="Grouping">
        <MpButton size="sm" variant={grouping === "endpoint" ? "tonal" : "text"} aria-pressed={grouping === "endpoint"} onClick={() => setGrouping("endpoint")}>
          By endpoint
        </MpButton>
        <MpButton size="sm" variant={grouping === "part" ? "tonal" : "text"} aria-pressed={grouping === "part"} onClick={() => setGrouping("part")}>
          Shared quarters
        </MpButton>
      </MpSpace>
      <section aria-label="Quarter range field">
        <MpDateRange {...range} editMode="popup" aria-label="Quarter range" placeholder={["Start quarter", "End quarter"]} />
      </section>
      <section aria-label="Standalone quarter range panel">
        <MpDateRangePicker {...range} renderExtra={() => <p>Reports use calendar quarters.</p>} />
      </section>
      <p>Committed value <output>{JSON.stringify(quarters)}</output></p>
    </section>
  );
}
