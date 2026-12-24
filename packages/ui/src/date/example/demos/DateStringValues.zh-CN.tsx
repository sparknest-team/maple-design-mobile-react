import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateStringValues() {
  const [date, setDate] = useState<CalendarSelection>("2026-09-10");
  const [month, setMonth] = useState<CalendarSelection>("2026-09");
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
      <p>字符串：{JSON.stringify(date)}</p>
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
      <MpDateRange
        editMode="popup"
        aria-label="月日范围字符串数组"
        value={range}
        onValueChange={setRange}
        format="MM-DD"
        valueFormat="MM-DD"
      />
      <p>月日数组：{JSON.stringify(range)}</p>
    </MpSpace>
  );
}
