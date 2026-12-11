import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeTypes() {
  const [yearRange, setYearRange] = useState<CalendarSelection>([]);
  const [monthRange, setMonthRange] = useState<CalendarSelection>([]);

  return (
    <MpSpace direction="column" size="lg">
      <div>
        <MpDateRange editMode="popup" aria-label="Year range" value={yearRange} onValueChange={setYearRange} type="year" placeholder="Select year range" clearable />
        <p>Year range: <output>{Array.isArray(yearRange) && yearRange.length ? yearRange.join(" ~ ") : "None"}</output></p>
      </div>
      <div>
        <MpDateRange editMode="popup" aria-label="Month range" value={monthRange} onValueChange={setMonthRange} type="month" placeholder="Select month range" clearable />
        <p>Month range: <output>{Array.isArray(monthRange) && monthRange.length ? monthRange.join(" ~ ") : "None"}</output></p>
      </div>
    </MpSpace>
  );
}
