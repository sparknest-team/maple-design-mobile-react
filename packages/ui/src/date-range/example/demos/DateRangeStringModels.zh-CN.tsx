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
        aria-label="日期字符串"
        value={date}
        onValueChange={setDate}
        format="YYYY-MM-DD"
        valueFormat="YYYY-MM-DD"
      />
      <p>日期字符串：{JSON.stringify(date)}</p>
      <MpDate
        editMode="popup"
        aria-label="月份字符串"
        type="month"
        value={month}
        onValueChange={setMonth}
        format="YYYY-MM"
        valueFormat="YYYY-MM"
      />
      <p>月份字符串：{JSON.stringify(month)}</p>
      <MpDate
        editMode="popup"
        aria-label="隐藏年份的完整日期"
        interactiveMode="picker"
        dateFields={monthDayFields}
        value={hiddenYearDate}
        onValueChange={setHiddenYearDate}
        format="MM-DD"
        valueFormat="YYYY-MM-DD"
      />
      <p>完整日期（保留年份）：{JSON.stringify(hiddenYearDate)}</p>
      <MpDateRange
        editMode="popup"
        aria-label="隐藏年份的完整日期范围"
        interactiveMode="picker"
        rangeGrouping="endpoint"
        dateFields={monthDayFields}
        value={hiddenYearRange}
        onValueChange={setHiddenYearRange}
        format="MM-DD"
        valueFormat="YYYY-MM-DD"
      />
      <p>完整范围（保留年份）：{JSON.stringify(hiddenYearRange)}</p>
      <MpDateRange
        editMode="popup"
        aria-label="月日范围"
        interactiveMode="picker"
        rangeGrouping="endpoint"
        dateFields={monthDayFields}
        value={range}
        onValueChange={setRange}
        format="MM-DD"
        valueFormat="MM-DD"
      />
      <p>月日数组：{JSON.stringify(range)}</p>
    </MpSpace>
  );
}
