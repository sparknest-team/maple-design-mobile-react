import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateTypes() {
  const [year, setYear] = useState<CalendarSelection>();
  const [month, setMonth] = useState<CalendarSelection>();

  return (
    <MpSpace direction="column" size="lg">
      <MpDate editMode="popup" aria-label="Select a year" type="year" value={year} onValueChange={setYear} placeholder="Select a year" clearable />
      <MpDate editMode="popup" aria-label="Select a month" type="month" value={month} onValueChange={setMonth} placeholder="Select a month" clearable />
    </MpSpace>
  );
}
