import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateExample() {
  const [date, setDate] = useState<CalendarSelection>();

  return (
    <MpSpace direction="column" size="lg">
      <MpDate
        editMode="popup"
        aria-label="Select a date"
        value={date}
        onValueChange={setDate}
        placeholder="Select a date"
        clearable
      />
    </MpSpace>
  );
}
