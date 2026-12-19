import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateMonth() {
  const [value, setValue] = useState<CalendarSelection>();

  return <MpDate editMode="popup" aria-label="Select month" type="month" value={value} onValueChange={setValue} placeholder="Select month" clearable />;
}
