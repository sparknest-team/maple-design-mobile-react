import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateExample() {
  const [date, setDate] = useState<CalendarSelection>();

  return (
    <MpSpace direction="column" size="lg">
      <MpDate
        editMode="popup"
        aria-label="请选择日期"
        value={date}
        onValueChange={setDate}
        placeholder="请选择日期"
        clearable
      />
    </MpSpace>
  );
}
