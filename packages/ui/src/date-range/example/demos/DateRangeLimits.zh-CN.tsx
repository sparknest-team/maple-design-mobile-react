import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeLimits() {
  const [value, setValue] = useState<CalendarSelection>(["2026/09/10", "2026/09/15"]);

  return (
    <section aria-label="日期范围限制">
      <p>选择 2026 年 9 月内的日期。星期日可以作为开始日期。结束日期必须选择其他日期。确认后提交，按 Escape 取消草稿。</p>
      <MpDateRange
        editMode="popup"
        aria-label="日期范围限制"
        rangeGrouping="endpoint"
        placeholder={["开始日期", "结束日期"]}
        value={value}
        onValueChange={setValue}
        format="DD-MM-YYYY"
        valueFormat="YYYY/MM/DD"
        min="2026/09/01"
        max="2026/09/30"
        disabledDate={(date, side) => side === "end" && date.getDay() === 0}
      />
      <p>已提交值 <output>{JSON.stringify(value)}</output></p>
    </section>
  );
}
