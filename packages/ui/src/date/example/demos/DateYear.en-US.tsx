import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateYear() {
  const [value, setValue] = useState<CalendarSelection>();

  return <MpDate editMode="popup" aria-label="Select year" type="year" value={value} onValueChange={setValue} placeholder="Select year" clearable />;
}
