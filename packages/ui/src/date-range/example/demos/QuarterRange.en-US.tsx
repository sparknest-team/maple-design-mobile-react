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
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="Grouping"
        value={grouping}
        options={[
          { label: "By endpoint", value: "endpoint" },
          { label: "Paired wheels", value: "part" },
        ]}
        onValueChange={next => {
          if (next === "endpoint" || next === "part") setGrouping(next);
        }}
      />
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
