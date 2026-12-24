import { useState } from "react";
import type { DateInteractiveMode } from "@maple-design/ui-react/date";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeCalendarMode() {
  const [mode, setMode] = useState<DateInteractiveMode>("scroll");
  const [showTime, setShowTime] = useState(false);
  const [hideYear, setHideYear] = useState(false);
  const [dateRange, setDateRange] = useState<CalendarSelection>([]);
  const [dateTimeRange, setDateTimeRange] = useState<CalendarSelection>([]);
  const dateFields = hideYear ? (["month", "day"] as const) : (["year", "month", "day"] as const);

  return (
    <MpSpace direction="column" align="stretch" size="lg">
      <MpFormItem layout="vertical" size="sm" label="Interactive mode (interactiveMode)">
        <MpRadioGroup
          aria-label="Interactive mode"
          variant="enclosed"
          size="sm"
          options={[
            { label: "Scroll months (scroll)", value: "scroll" },
            { label: "Paged month (page)", value: "page" },
            { label: "Week line (line)", value: "line" },
            { label: "Column wheel (picker)", value: "picker" },
          ]}
          value={mode}
          onValueChange={next => {
            if (next === "scroll" || next === "page" || next === "line" || next === "picker") setMode(next);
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
      <p>
        Use <code>interactiveMode</code> to switch among the three calendar views and column wheels; enable time to
        compare date-time ranges while preserving selections.
      </p>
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
        interactiveMode={mode}
        showTime={showTime}
        disableConfirm={false}
      />
    </MpSpace>
  );
}
