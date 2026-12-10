import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateTypes() {
  const [year, setYear] = useState<CalendarSelection>("2026");
  const [quarter, setQuarter] = useState<CalendarSelection>("2026-04");
  const [month, setMonth] = useState<CalendarSelection>("2026-09");
  const [week, setWeek] = useState<CalendarSelection>("2026-09-14");

  return (
    <MpSpace direction="column" size="lg">
      <div>
        <MpDate editMode="popup" aria-label="Select year" type="year" value={year} onValueChange={setYear} placeholder="Select a year" clearable />
        <p>Year: <output>{String(year || "None")}</output></p>
      </div>
      <div>
        <MpDate editMode="popup" aria-label="Select quarter" type="quarter" value={quarter} onValueChange={setQuarter} placeholder="Select a quarter" clearable />
        <p>Quarter: <output>{String(quarter || "None")}</output></p>
      </div>
      <div>
        <MpDate editMode="popup" aria-label="Select month" type="month" value={month} onValueChange={setMonth} placeholder="Select a month" clearable />
        <p>Month: <output>{String(month || "None")}</output></p>
      </div>
      <div>
        <MpDate editMode="popup" aria-label="Select week" type="week" value={week} onValueChange={setWeek} placeholder="Select a week" clearable />
        <p>Week: <output>{String(week || "None")}</output></p>
      </div>
    </MpSpace>
  );
}
