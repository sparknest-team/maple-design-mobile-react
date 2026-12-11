import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeBasicUsage() {
  const [range, setRange] = useState<CalendarSelection>([]);

  return (
    <MpSpace direction="column" size="lg">
      <MpDateRange
        editMode="popup"
        aria-label="日期范围"
        value={range}
        onValueChange={setRange}
        placeholder="请选择日期范围"
        clearable
      />
      <p>已选范围：<output>{Array.isArray(range) && range.length ? range.join(" ~ ") : "未选择"}</output></p>
    </MpSpace>
  );
}
