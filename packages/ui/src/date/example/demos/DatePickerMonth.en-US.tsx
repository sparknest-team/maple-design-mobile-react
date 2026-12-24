import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DatePickerMonth() {
  const [date, setDate] = useState<CalendarSelection>("2021-04-08");

  return <MpDatePicker value={date} onValueChange={setDate} type="month" elevation />;
}
