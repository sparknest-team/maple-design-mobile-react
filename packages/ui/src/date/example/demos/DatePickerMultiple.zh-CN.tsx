import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DatePickerMultiple() {
  const [dates, setDates] = useState<CalendarSelection>([]);

  return (
    <MpSpace direction="column" size="md">
      <MpDatePicker value={dates} onValueChange={setDates} multiple />
      <p>已选日期：<output>{Array.isArray(dates) && dates.length ? dates.join("、") : "未选择"}</output></p>
    </MpSpace>
  );
}
