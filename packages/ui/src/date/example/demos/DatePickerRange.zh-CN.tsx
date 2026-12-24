import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DatePickerRange() {
  const [date, setDate] = useState<CalendarSelection>(["2021-04-08", "2021-04-20"]);

  return <MpDatePicker value={date} onValueChange={setDate} type="date" range />;
}
