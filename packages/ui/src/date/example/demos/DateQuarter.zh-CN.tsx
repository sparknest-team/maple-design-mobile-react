import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateQuarter() {
  const [value, setValue] = useState<CalendarSelection>();

  return <MpDate editMode="popup" aria-label="选择季度" type="quarter" value={value} onValueChange={setValue} placeholder="选择季度" clearable />;
}
