import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeMonth() {
  const [value, setValue] = useState<CalendarSelection>([]);

  return <MpDateRange editMode="popup" aria-label="Select month range" type="month" value={value} onValueChange={setValue} placeholder="Select month range" clearable />;
}
