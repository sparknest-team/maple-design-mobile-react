import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeTypes() {
  const [yearRange, setYearRange] = useState<CalendarSelection>([]);
  const [monthRange, setMonthRange] = useState<CalendarSelection>([]);

  return (
    <MpSpace direction="column" size="lg">
      <MpDateRange
        editMode="popup"
        aria-label="Year range"
        value={yearRange}
        onValueChange={setYearRange}
        type="year"
        placeholder="Select a year range"
        clearable
      />
      <MpDateRange
        editMode="popup"
        aria-label="Month range"
        value={monthRange}
        onValueChange={setMonthRange}
        type="month"
        placeholder="Select a month range"
        clearable
      />
    </MpSpace>
  );
}
