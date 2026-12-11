import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeBasicUsage() {
  const [range, setRange] = useState<CalendarSelection>([]);

  return (
    <MpSpace direction="column" size="lg">
      <MpDateRange
        editMode="popup"
        aria-label="Date range"
        value={range}
        onValueChange={setRange}
        placeholder="Select date range"
        clearable
      />
      <p>Selected: <output>{Array.isArray(range) && range.length ? range.join(" ~ ") : "None"}</output></p>
    </MpSpace>
  );
}
