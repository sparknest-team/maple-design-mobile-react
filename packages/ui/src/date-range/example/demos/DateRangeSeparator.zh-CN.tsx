import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeSeparator() {
  const [customSeparator, setCustomSeparator] = useState<CalendarSelection>([]);

  return (
    <MpSpace direction="column" size="lg">
      <MpDateRange
        editMode="popup"
        aria-label="自定义分隔符"
        value={customSeparator}
        onValueChange={setCustomSeparator}
        separator=" 至 "
        placeholder="自定义分隔符"
        clearable
      />
    </MpSpace>
  );
}
