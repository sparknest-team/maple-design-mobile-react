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
      <MpFormItem layout="vertical" size="sm" label="Selection mode">
        <MpRadioGroup
          aria-label="Selection mode"
          variant="enclosed"
          size="sm"
          options={[
            { label: "Calendar selection", value: "calendar" },
            { label: "Column selection", value: "picker" },
          ]}
          value={mode}
          onValueChange={next => {
            if (next === "calendar" || next === "picker") setMode(next);
          }}
        />
      </MpFormItem>
      <MpSpace align="center">
        <span>Include time</span>
        <MpSwitch editMode="direct" aria-label="Include time" value={showTime} onValueChange={next => setShowTime(next === true)} />
      </MpSpace>
      {mode === "picker" && (
        <MpSpace align="center">
          <span>Hide year column</span>
          <MpSwitch editMode="direct" aria-label="Hide year column" value={hideYear} onValueChange={next => setHideYear(next === true)} />
        </MpSpace>
      )}
      <p>Switch between calendar and wheels; enable time to compare date-time ranges. Selections are kept when switching modes.</p>
      <MpDateRange
        editMode="popup"
        aria-label="Date range"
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
