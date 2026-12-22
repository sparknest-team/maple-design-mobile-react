import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateStringValues() {
  const [date, setDate] = useState<CalendarSelection>("2026-09-10");
  const [month, setMonth] = useState<CalendarSelection>("2026-09");
  const [range, setRange] = useState<CalendarSelection>(["09-10", "10-10"]);

  return (
    <MpSpace direction="column" size="md">
      <MpDate
        editMode="popup"
        aria-label="Date string"
        value={date}
        onValueChange={setDate}
        format="YYYY-MM-DD"
        valueFormat="YYYY-MM-DD"
      />
      <p>Date string: <output>{JSON.stringify(date)}</output></p>
      <MpDate
        editMode="popup"
        aria-label="Month string"
        type="month"
        value={month}
        onValueChange={setMonth}
        format="YYYY-MM"
        valueFormat="YYYY-MM"
      />
      <p>Month string: <output>{JSON.stringify(month)}</output></p>
      <MpDateRange
        editMode="popup"
        aria-label="Month-day range array"
        interactiveMode="picker"
        rangeGrouping="endpoint"
        dateFields={["month", "day"]}
        value={range}
        onValueChange={setRange}
        format="MM-DD"
        valueFormat="MM-DD"
      />
      <p>Month/day array: <output>{JSON.stringify(range)}</output></p>
    </MpSpace>
  );
}
