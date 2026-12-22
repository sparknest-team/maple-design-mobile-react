import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateTimePresentation() {
  const [value, setValue] = useState<CalendarSelection>("2026-10-22 13:30");

  return (
    <MpSpace direction="column" size="lg">
      <MpDatePicker
        value={value}
        onValueChange={setValue}
        showTime
        timeFields={["hour", "minute"]}
        format="YYYY-MM-DD HH:mm"
        valueFormat="YYYY-MM-DD HH:mm"
      />
      <MpDatePicker
        interactiveMode="picker"
        pickerProps={{ optionHeight: 36, optionCount: 4 }}
      />
    </MpSpace>
  );
}
