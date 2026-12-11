import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DatePickerDateTime() {
  const [calendarPicker, setCalendarPicker] = useState<CalendarSelection>("2025-01-15 10:29");
  const [picker, setPicker] = useState<CalendarSelection>("2025-01-15 10:29");

  return (
    <MpSpace direction="column" size="lg">
      <MpDatePicker
        value={calendarPicker}
        onValueChange={setCalendarPicker}
        showTime
        timeFields={["hour", "minute"]}
        format="YYYY-MM-DD HH:mm"
        valueFormat="YYYY-MM-DD HH:mm"
        presentation="calendarPicker"
      />
      <MpDatePicker
        value={picker}
        onValueChange={setPicker}
        showTime
        timeFields={["hour", "minute"]}
        format="YYYY-MM-DD HH:mm"
        valueFormat="YYYY-MM-DD HH:mm"
        presentation="picker"
      />
    </MpSpace>
  );
}
