import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DatePickerCalendar() {
  const [date, setDate] = useState<CalendarSelection>("2021-04-08");

  return (
    <MpSpace direction="column" size="md">
      <MpDatePicker value={date} onValueChange={setDate} presentation="calendar" />
      <p>Selected: <output>{String(date ?? "")}</output></p>
    </MpSpace>
  );
}
