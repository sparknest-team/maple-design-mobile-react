import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DatePickerMultiple() {
  const [date, setDate] = useState<CalendarSelection>([]);

  return <MpDatePicker value={date} onValueChange={setDate} multiple />;
}
