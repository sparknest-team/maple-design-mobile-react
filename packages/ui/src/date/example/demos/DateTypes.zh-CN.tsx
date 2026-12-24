import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateTypes() {
  const [year, setYear] = useState<CalendarSelection>();
  const [month, setMonth] = useState<CalendarSelection>();

  return (
    <MpSpace direction="column" size="lg">
      <MpDate editMode="popup" aria-label="选择年" type="year" value={year} onValueChange={setYear} placeholder="选择年" clearable />
      <MpDate editMode="popup" aria-label="选择月" type="month" value={month} onValueChange={setMonth} placeholder="选择月" clearable />
    </MpSpace>
  );
}
