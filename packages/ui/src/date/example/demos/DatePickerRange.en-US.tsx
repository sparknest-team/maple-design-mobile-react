import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DatePickerRange() {
  const [range, setRange] = useState<CalendarSelection>(["2021-04-08", "2021-04-20"]);

  return (
    <MpSpace direction="column" size="md">
      <MpDatePicker value={range} onValueChange={setRange} type="date" range />
      <p>Selected range: <output>{Array.isArray(range) ? range.join(" ~ ") : String(range ?? "")}</output></p>
    </MpSpace>
  );
}
