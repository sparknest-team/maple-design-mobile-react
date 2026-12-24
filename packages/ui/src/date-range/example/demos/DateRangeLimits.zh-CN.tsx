import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeLimits() {
  const [value, setValue] = useState<CalendarSelection>(["2026/09/10", "2026/09/15"]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <MpDateRange
        editMode="popup"
        aria-label="日期范围限制"
        value={value}
        onValueChange={setValue}
        valueFormat="YYYY/MM/DD"
        format="DD-MM-YYYY"
        min="2026/09/01"
        max="2026/09/30"
        disabledDate={(date, side) => side === "end" && date.getDay() === 0}
      />
      <p style={{ margin: 0 }}>仅可选九月，结束日期不能是周日。确认提交，取消丢弃草稿。</p>
      <output>{JSON.stringify(value)}</output>
    </div>
  );
}
