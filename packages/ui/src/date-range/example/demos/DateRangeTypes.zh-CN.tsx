import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeTypes() {
  const [yearRange, setYearRange] = useState<CalendarSelection>([]);
  const [monthRange, setMonthRange] = useState<CalendarSelection>([]);

  return (
    <MpSpace direction="column" size="lg">
      <div>
        <MpDateRange editMode="popup" aria-label="年范围" value={yearRange} onValueChange={setYearRange} type="year" placeholder="选择年范围" clearable />
        <p>年范围：<output>{Array.isArray(yearRange) && yearRange.length ? yearRange.join(" ~ ") : "未选择"}</output></p>
      </div>
      <div>
        <MpDateRange editMode="popup" aria-label="月范围" value={monthRange} onValueChange={setMonthRange} type="month" placeholder="选择月范围" clearable />
        <p>月范围：<output>{Array.isArray(monthRange) && monthRange.length ? monthRange.join(" ~ ") : "未选择"}</output></p>
      </div>
    </MpSpace>
  );
}
