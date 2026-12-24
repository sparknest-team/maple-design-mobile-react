import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateFieldProtocol() {
  const [disabled, setDisabled] = useState(false);
  const [date, setDate] = useState<CalendarSelection>("2026-09-22");
  const [dateRange, setDateRange] = useState<CalendarSelection>(["2026-09-22", "2026-09-24"]);
  const [time, setTime] = useState<TimeModelValue>("09:00");
  const [timeRange, setTimeRange] = useState<TimeRangeModelValue>(["23:00", "01:00"]);

  return (
    <MpSpace direction="column">
      <p>范围字段：点击右侧输入可从结束端选择；面板切换起止端只修改草稿，确认后写回。</p>
      <span>禁用字段</span>
      <MpSwitch
        editMode="direct"
        aria-label="禁用字段"
        value={disabled}
        onValueChange={next => setDisabled(next === true)}
      />
      <MpDate
        editMode="popup"
        aria-label="日期"
        value={date}
        onValueChange={setDate}
        disabled={disabled}
        clearable
        placeholder="日期"
      />
      <MpDateRange
        editMode="popup"
        aria-label="日期范围"
        value={dateRange}
        onValueChange={setDateRange}
        disabled={disabled}
        clearable
        placeholder="日期范围"
      />
      <MpTime
        editMode="popup"
        aria-label="时间"
        value={time}
        onValueChange={setTime}
        format="HH:mm"
        disabled={disabled}
        clearable
        placeholder="时间"
      />
      <MpTimeRange
        editMode="popup"
        aria-label="时间范围"
        value={timeRange}
        onValueChange={setTimeRange}
        format="HH:mm"
        disabled={disabled}
        clearable
        showNextDay
        placeholder="时间范围"
      />
      <p>日期：{String(date || "未选择")}；日期范围：{JSON.stringify(dateRange)}</p>
      <p>时间：{String(time || "未选择")}；时间范围：{JSON.stringify(timeRange)}</p>
    </MpSpace>
  );
}
