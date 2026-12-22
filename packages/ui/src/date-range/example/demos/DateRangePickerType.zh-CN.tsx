import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangePickerType() {
  const [yearRange, setYearRange] = useState<CalendarSelection>(["2020", "2024"]);
  const [monthRange, setMonthRange] = useState<CalendarSelection>(["2024-01", "2024-06"]);

  return (
    <MpSpace direction="column" size="lg">
      <MpDateRangePicker
        value={yearRange}
        onValueChange={setYearRange}
        rangeGrouping="endpoint"
        interactiveMode="picker"
        type="year"
      />
      <MpDateRangePicker
        value={monthRange}
        onValueChange={setMonthRange}
        rangeGrouping="endpoint"
        interactiveMode="picker"
        type="month"
      />
    </MpSpace>
  );
}
