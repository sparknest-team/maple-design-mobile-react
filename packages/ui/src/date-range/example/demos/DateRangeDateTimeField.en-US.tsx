import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeDateTimeField() {
  const [dateTimeRange, setDateTimeRange] = useState<CalendarSelection>([]);

  return (
    <MpSpace direction="column" size="lg">
      <p>
        Select Start or End above, then choose a half-hour time beside the calendar. Now sets that endpoint to the
        current date and time.
      </p>
      <MpDateRange
        editMode="popup"
        aria-label="Date and time range"
        value={dateTimeRange}
        onValueChange={setDateTimeRange}
        rangeGrouping="endpoint"
        showTime
        timeFields={["hour", "minute"]}
        format="YYYY-MM-DD HH:mm"
        valueFormat="YYYY-MM-DD HH:mm"
        placeholder="Select date and time range"
        clearable
      />
    </MpSpace>
  );
}
