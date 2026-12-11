import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateMultiple() {
  const [dates, setDates] = useState<CalendarSelection>(["2026-09-10", "2026-09-16"]);

  return (
    <MpSpace direction="column" size="lg">
      <MpDate
        editMode="popup"
        aria-label="Multiple dates"
        multiple
        value={dates}
        onValueChange={setDates}
        placeholder="Select multiple dates"
        clearable
      />
      <p>Selected dates: <output>{Array.isArray(dates) && dates.length ? dates.join(", ") : "None"}</output></p>
    </MpSpace>
  );
}
