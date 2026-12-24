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
      <p>
        Range fields: tap the right input to edit the end. Switching sides only changes the draft; Confirm commits it.
      </p>
      <span>Disable fields</span>
      <MpSwitch
        editMode="direct"
        aria-label="Disable fields"
        value={disabled}
        onValueChange={next => setDisabled(next === true)}
      />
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
        value={dateRange}
        onValueChange={setDateRange}
        disabled={disabled}
        clearable
        placeholder="Date range"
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
        placeholder="Time range"
      />
      <p>Date: {String(date || "Empty")}; Date range: {JSON.stringify(dateRange)}</p>
      <p>Time: {String(time || "Empty")}; Time range: {JSON.stringify(timeRange)}</p>
    </MpSpace>
  );
}
