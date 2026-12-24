import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

const monthDayFields = ["month", "day"] as const;

export default function DateRangeStringModels() {
  const [date, setDate] = useState<CalendarSelection>("2026-09-10");
  const [month, setMonth] = useState<CalendarSelection>("2026-09");
  const [hiddenYearDate, setHiddenYearDate] = useState<CalendarSelection>("2024-02-28");
  const [hiddenYearRange, setHiddenYearRange] = useState<CalendarSelection>(["2024-02-28", "2024-03-01"]);
  const [range, setRange] = useState<CalendarSelection>(["09-10", "10-10"]);

  return (
    <MpSpace direction="column">
      <MpDate
        editMode="popup"
        aria-label="Date string"
        value={date}
        onValueChange={setDate}
        format="YYYY-MM-DD"
        valueFormat="YYYY-MM-DD"
      />
      <p>String: {JSON.stringify(date)}</p>
      <MpDate
        editMode="popup"
        aria-label="Month string"
        type="month"
        value={month}
        onValueChange={setMonth}
        format="YYYY-MM"
        valueFormat="YYYY-MM"
      />
      <p>Month string: {JSON.stringify(month)}</p>
      <MpDate
        editMode="popup"
        aria-label="Full date with year hidden"
        interactiveMode="picker"
        dateFields={monthDayFields}
        value={hiddenYearDate}
        onValueChange={setHiddenYearDate}
        format="MM-DD"
        valueFormat="YYYY-MM-DD"
      />
      <p>Full date, year retained: {JSON.stringify(hiddenYearDate)}</p>
      <MpDateRange
        editMode="popup"
        aria-label="Full range with years hidden"
        interactiveMode="picker"
        rangeGrouping="endpoint"
        dateFields={monthDayFields}
        value={hiddenYearRange}
        onValueChange={setHiddenYearRange}
        format="MM-DD"
        valueFormat="YYYY-MM-DD"
      />
      <p>Full range, years retained: {JSON.stringify(hiddenYearRange)}</p>
      <MpDateRange
        editMode="popup"
        aria-label="Month/day range"
        interactiveMode="picker"
        rangeGrouping="endpoint"
        dateFields={monthDayFields}
        value={range}
        onValueChange={setRange}
        format="MM-DD"
        valueFormat="MM-DD"
      />
      <p>Month/day array: {JSON.stringify(range)}</p>
    </MpSpace>
  );
}
