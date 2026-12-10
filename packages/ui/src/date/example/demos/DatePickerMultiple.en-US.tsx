import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DatePickerMultiple() {
  const [dates, setDates] = useState<CalendarSelection>([]);

  return (
    <MpSpace direction="column" size="md">
      <MpDatePicker value={dates} onValueChange={setDates} multiple />
      <p>Selected dates: <output>{Array.isArray(dates) && dates.length ? dates.join(", ") : "None"}</output></p>
    </MpSpace>
  );
}
