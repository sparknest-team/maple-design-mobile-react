import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeDateTimeField() {
  const [dateTimeRange, setDateTimeRange] = useState<CalendarSelection>([]);

  return (
    <MpSpace direction="column" size="lg">
      <p>Select Start or End at the top, then pick a half-hour slot beside the calendar for that endpoint. Now sets the active endpoint to the current date and time.</p>
      <MpDateRange
        editMode="popup"
        aria-label="Date-time range"
        value={dateTimeRange}
        onValueChange={setDateTimeRange}
        rangeGrouping="endpoint"
        showTime
        timeFields={["hour", "minute"]}
        format="YYYY-MM-DD HH:mm"
        valueFormat="YYYY-MM-DD HH:mm"
        placeholder="Select date-time range"
        clearable
      />
      <p>Selected: <output>{Array.isArray(dateTimeRange) && dateTimeRange.length ? dateTimeRange.join(" ~ ") : "None"}</output></p>
    </MpSpace>
  );
}
