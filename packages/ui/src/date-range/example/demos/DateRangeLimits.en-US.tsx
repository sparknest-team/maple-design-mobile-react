import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeLimits() {
  const [value, setValue] = useState<CalendarSelection>(["2026/09/10", "2026/09/15"]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <MpDateRange
        editMode="popup"
        aria-label="Date range limits"
        value={value}
        onValueChange={setValue}
        valueFormat="YYYY/MM/DD"
        format="DD-MM-YYYY"
        min="2026/09/01"
        max="2026/09/30"
        disabledDate={(date, side) => side === "end" && date.getDay() === 0}
      />
      <p style={{ margin: 0 }}>September only; Sundays cannot be the end date. Confirm commits; cancel discards the draft.</p>
      <output>{JSON.stringify(value)}</output>
    </div>
  );
}
