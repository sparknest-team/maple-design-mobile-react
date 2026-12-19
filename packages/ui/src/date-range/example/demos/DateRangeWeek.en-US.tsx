import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeWeek() {
  const [value, setValue] = useState<CalendarSelection>([]);

  return <MpDateRange editMode="popup" aria-label="Select week range" type="week" value={value} onValueChange={setValue} placeholder="Select week range" clearable />;
}
