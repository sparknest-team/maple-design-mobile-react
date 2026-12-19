import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateWeek() {
  const [value, setValue] = useState<CalendarSelection>();

  return <MpDate editMode="popup" aria-label="选择周" type="week" value={value} onValueChange={setValue} placeholder="选择周" clearable />;
}
