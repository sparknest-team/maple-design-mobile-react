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
      <p>Tapping the end value opens the range editor on the end side. Switching endpoints inside the popup edits the draft and writes back only on confirmation.</p>
      <MpSpace align="center">
        <span>Disable fields</span>
        <MpSwitch
          editMode="direct"
          aria-label="Disable fields"
          value={disabled}
          onValueChange={next => setDisabled(next === true)}
        />
      </MpSpace>
      <MpDate
        editMode="popup"
        aria-label="Date"
        value={date}
        onValueChange={setDate}
        disabled={disabled}
        clearable
        placeholder="Date"
      />
      <MpDateRange
        editMode="popup"
        aria-label="Date range"
        rangeGrouping="endpoint"
        value={dateRange}
        onValueChange={setDateRange}
        disabled={disabled}
        clearable
        placeholder={["Start date", "End date"]}
      />
      <MpTime
        editMode="popup"
        aria-label="Time"
        value={time}
        onValueChange={setTime}
        format="HH:mm"
        disabled={disabled}
        clearable
        placeholder="Time"
      />
      <MpTimeRange
        editMode="popup"
        aria-label="Time range"
        value={timeRange}
        onValueChange={setTimeRange}
        format="HH:mm"
        disabled={disabled}
        clearable
        showNextDay
        placeholder={["Start time", "End time"]}
      />
      <p>Date: <output>{String(date || "None")}</output>; Date range: <output>{JSON.stringify(dateRange)}</output></p>
      <p>Time: <output>{String(time || "None")}</output>; Time range: <output>{JSON.stringify(timeRange)}</output></p>
    </MpSpace>
  );
}
