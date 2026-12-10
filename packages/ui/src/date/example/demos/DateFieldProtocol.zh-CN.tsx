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
    <MpSpace direction="column" size="md">
      <p>范围字段点击右侧终点可直接编辑结束端；弹层内切换起止端仅修改草稿，确认后才写回模型。</p>
      <MpSpace align="center">
        <span>禁用字段</span>
        <MpSwitch
          editMode="direct"
          aria-label="禁用字段"
          value={disabled}
          onValueChange={next => setDisabled(next === true)}
        />
      </MpSpace>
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
        rangeGrouping="endpoint"
        value={dateRange}
        onValueChange={setDateRange}
        disabled={disabled}
        clearable
        placeholder={["开始日期", "结束日期"]}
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
        placeholder={["开始时间", "结束时间"]}
      />
      <p>日期：<output>{String(date || "未选择")}</output>；日期范围：<output>{JSON.stringify(dateRange)}</output></p>
      <p>时间：<output>{String(time || "未选择")}</output>；时间范围：<output>{JSON.stringify(timeRange)}</output></p>
    </MpSpace>
  );
}
