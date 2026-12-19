import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeYear() {
  const [value, setValue] = useState<CalendarSelection>([]);

  return <MpDateRange editMode="popup" aria-label="Select year range" type="year" value={value} onValueChange={setValue} placeholder="Select year range" clearable />;
}
