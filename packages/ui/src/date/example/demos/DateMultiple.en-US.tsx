import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateMultiple() {
  const [multiple, setMultiple] = useState<CalendarSelection>([]);

  return (
    <MpSpace direction="column" size="lg">
      <MpDate
        editMode="popup"
        aria-label="Select multiple dates"
        multiple
        value={multiple}
        onValueChange={setMultiple}
        placeholder="Select multiple dates"
        clearable
      />
    </MpSpace>
  );
}
