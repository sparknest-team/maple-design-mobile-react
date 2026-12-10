import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeLimits() {
  const [value, setValue] = useState<CalendarSelection>(["2026/09/10", "2026/09/15"]);

  return (
    <section aria-label="Date range limits">
      <p>Choose dates in September 2026. You can start on a Sunday. The end date can be any permitted day except Sunday. Confirm to commit or press Escape to discard the draft.</p>
      <MpDateRange
        editMode="popup"
        aria-label="Date range limits"
        rangeGrouping="endpoint"
        placeholder={["Start date", "End date"]}
        value={value}
        onValueChange={setValue}
        format="DD-MM-YYYY"
        valueFormat="YYYY/MM/DD"
        min="2026/09/01"
        max="2026/09/30"
        disabledDate={(date, side) => side === "end" && date.getDay() === 0}
      />
      <p>Committed value <output>{JSON.stringify(value)}</output></p>
    </section>
  );
}
