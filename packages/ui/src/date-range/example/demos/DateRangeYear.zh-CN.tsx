import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeYear() {
  const [value, setValue] = useState<CalendarSelection>([]);

  return <MpDateRange editMode="popup" aria-label="选择年份范围" type="year" value={value} onValueChange={setValue} placeholder="选择年份范围" clearable />;
}
