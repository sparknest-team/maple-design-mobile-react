import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangePickerDateTime() {
  const [calendarPicker, setCalendarPicker] = useState<CalendarSelection>(["2025-01-15 10:29", "2025-01-16 11:29"]);
  const [seconds, setSeconds] = useState<CalendarSelection>(["2025-01-15 10:29:30", "2025-01-16 11:29:45"]);
  const [picker, setPicker] = useState<CalendarSelection>(["2025-01-15 10:29", "2025-01-16 11:29"]);

  return (
    <MpSpace direction="column" size="lg">
      <MpDateRangePicker
        value={calendarPicker}
        onValueChange={setCalendarPicker}
        showTime
        timeFields={["hour", "minute"]}
        format="YYYY-MM-DD HH:mm"
        valueFormat="YYYY-MM-DD HH:mm"
        presentation="calendarPicker"
      />
      <MpDateRangePicker
        value={seconds}
        onValueChange={setSeconds}
        showTime
        timeFields={["hour", "minute", "second"]}
        presentation="calendarPicker"
      />
      <MpDateRangePicker
        value={picker}
        onValueChange={setPicker}
        showTime
        timeFields={["hour", "minute"]}
        format="YYYY-MM-DD HH:mm"
        valueFormat="YYYY-MM-DD HH:mm"
        rangeGrouping="endpoint"
        presentation="picker"
      />
    </MpSpace>
  );
}
