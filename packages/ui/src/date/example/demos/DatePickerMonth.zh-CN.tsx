import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DatePickerMonth() {
  const [date, setDate] = useState<CalendarSelection>("2021-04-08");

  return (
    <MpSpace direction="column" size="md">
      <MpDatePicker value={date} onValueChange={setDate} type="month" elevation />
      <p>已选月份：<output>{String(date ?? "")}</output></p>
    </MpSpace>
  );
}
