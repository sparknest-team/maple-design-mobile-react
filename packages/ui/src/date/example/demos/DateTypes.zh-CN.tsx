import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateTypes() {
  const [year, setYear] = useState<CalendarSelection>("2026");
  const [quarter, setQuarter] = useState<CalendarSelection>("2026-04");
  const [month, setMonth] = useState<CalendarSelection>("2026-09");
  const [week, setWeek] = useState<CalendarSelection>("2026-09-14");

  return (
    <MpSpace direction="column" size="lg">
      <div>
        <MpDate editMode="popup" aria-label="选择年份" type="year" value={year} onValueChange={setYear} placeholder="选择年" clearable />
        <p>年份：<output>{String(year || "未选择")}</output></p>
      </div>
      <div>
        <MpDate editMode="popup" aria-label="选择季度" type="quarter" value={quarter} onValueChange={setQuarter} placeholder="选择季度" clearable />
        <p>季度：<output>{String(quarter || "未选择")}</output></p>
      </div>
      <div>
        <MpDate editMode="popup" aria-label="选择月份" type="month" value={month} onValueChange={setMonth} placeholder="选择月" clearable />
        <p>月份：<output>{String(month || "未选择")}</output></p>
      </div>
      <div>
        <MpDate editMode="popup" aria-label="选择周" type="week" value={week} onValueChange={setWeek} placeholder="选择周" clearable />
        <p>周：<output>{String(week || "未选择")}</output></p>
      </div>
    </MpSpace>
  );
}
