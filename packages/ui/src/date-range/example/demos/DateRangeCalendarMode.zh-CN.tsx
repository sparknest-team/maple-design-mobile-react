import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeCalendarMode() {
  const [mode, setMode] = useState<"calendar" | "picker">("calendar");
  const [showTime, setShowTime] = useState(false);
  const [hideYear, setHideYear] = useState(false);
  const [dateRange, setDateRange] = useState<CalendarSelection>([]);
  const [dateTimeRange, setDateTimeRange] = useState<CalendarSelection>([]);
  const dateFields = hideYear ? (["month", "day"] as const) : (["year", "month", "day"] as const);

  return (
    <MpSpace direction="column" align="stretch" size="lg">
      <MpFormItem layout="vertical" size="sm" label="选择模式">
        <MpRadioGroup
          aria-label="选择模式"
          variant="enclosed"
          size="sm"
          options={[
            { label: "日历选择", value: "calendar" },
            { label: "列式选择", value: "picker" },
          ]}
          value={mode}
          onValueChange={next => {
            if (next === "calendar" || next === "picker") setMode(next);
          }}
        />
      </MpFormItem>
      <MpSpace align="center">
        <span>包含时间</span>
        <MpSwitch editMode="direct" aria-label="包含时间" value={showTime} onValueChange={next => setShowTime(next === true)} />
      </MpSpace>
      {mode === "picker" && (
        <MpSpace align="center">
          <span>不选择年份</span>
          <MpSwitch editMode="direct" aria-label="不选择年份" value={hideYear} onValueChange={next => setHideYear(next === true)} />
        </MpSpace>
      )}
      <p>切换日历选择与列式选择；开启“包含时间”可体验日期时间范围，切换模式保留已选值。</p>
      <MpDateRange
        editMode="popup"
        aria-label="日期范围"
        rangeGrouping="endpoint"
        value={showTime ? dateTimeRange : dateRange}
        onValueChange={showTime ? setDateTimeRange : setDateRange}
        dateFields={dateFields}
        timeFields={["hour", "minute"]}
        format={showTime ? "YYYY-MM-DD HH:mm" : "YYYY-MM-DD"}
        valueFormat={showTime ? "YYYY-MM-DD HH:mm" : "YYYY-MM-DD"}
        panelType={mode}
        showTime={showTime}
        disableConfirm={false}
      />
    </MpSpace>
  );
}
