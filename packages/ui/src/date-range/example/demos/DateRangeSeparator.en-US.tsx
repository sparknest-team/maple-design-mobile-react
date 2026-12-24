import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeSeparator() {
  const [customSeparator, setCustomSeparator] = useState<CalendarSelection>([]);

  return (
    <MpSpace direction="column" size="lg">
      <MpDateRange
        editMode="popup"
        aria-label="Custom separator"
        value={customSeparator}
        onValueChange={setCustomSeparator}
        separator=" to "
        placeholder="Custom separator"
        clearable
      />
    </MpSpace>
  );
}
