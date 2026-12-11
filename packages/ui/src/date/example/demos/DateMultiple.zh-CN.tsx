import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateMultiple() {
  const [dates, setDates] = useState<CalendarSelection>(["2026-09-10", "2026-09-16"]);

  return (
    <MpSpace direction="column" size="lg">
      <MpDate
        editMode="popup"
        aria-label="多选日期"
        multiple
        value={dates}
        onValueChange={setDates}
        placeholder="多选日期"
        clearable
      />
      <p>已选日期：<output>{Array.isArray(dates) && dates.length ? dates.join("、") : "未选择"}</output></p>
    </MpSpace>
  );
}
