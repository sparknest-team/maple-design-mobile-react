import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeDateTimeField() {
  const [dateTimeRange, setDateTimeRange] = useState<CalendarSelection>([]);

  return (
    <MpSpace direction="column" size="lg">
      <p>在顶部选中开始或结束，再点日历右侧的半小时时间即可调整这一端。点「此刻」会把这一端设为当前日期和时间。</p>
      <MpDateRange
        editMode="popup"
        aria-label="日期时间范围"
        value={dateTimeRange}
        onValueChange={setDateTimeRange}
        rangeGrouping="endpoint"
        showTime
        timeFields={["hour", "minute"]}
        format="YYYY-MM-DD HH:mm"
        valueFormat="YYYY-MM-DD HH:mm"
        placeholder="请选择日期时间范围"
        clearable
      />
      <p>已选范围：<output>{Array.isArray(dateTimeRange) && dateTimeRange.length ? dateTimeRange.join(" ~ ") : "未选择"}</output></p>
    </MpSpace>
  );
}
