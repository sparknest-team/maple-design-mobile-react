import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

const disabledDate = (val: Date) => val.getDate() % 2 === 0;

export default function DatePickerLimit() {
  const [date, setDate] = useState<CalendarSelection>("2020-11-11");

  return (
    <MpSpace direction="column" size="md">
      <MpDatePicker
        value={date}
        onValueChange={setDate}
        min="2020-10-15"
        max="2021-01-15"
        disabledDate={disabledDate}
      />
      <p>Selected date: <output>{String(date ?? "")}</output></p>
    </MpSpace>
  );
}
