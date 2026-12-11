import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangePickerReadOnly() {
  const [range, setRange] = useState<CalendarSelection>(["2024-01-01", "2024-01-15"]);

  return (
    <MpSpace direction="column" size="md">
      <MpDateRangePicker value={range} onValueChange={setRange} readonly />
      <p>Read-only range: <output>{Array.isArray(range) ? range.join(" ~ ") : ""}</output></p>
    </MpSpace>
  );
}
