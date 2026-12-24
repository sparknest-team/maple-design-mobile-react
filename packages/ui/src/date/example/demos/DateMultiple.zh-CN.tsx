import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateMultiple() {
  const [multiple, setMultiple] = useState<CalendarSelection>([]);

  return (
    <MpSpace direction="column" size="lg">
      <MpDate
        editMode="popup"
        aria-label="多选日期"
        multiple
        value={multiple}
        onValueChange={setMultiple}
        placeholder="多选日期"
        clearable
      />
    </MpSpace>
  );
}
