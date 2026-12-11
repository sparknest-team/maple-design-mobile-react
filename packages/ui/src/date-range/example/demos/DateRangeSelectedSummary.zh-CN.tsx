import { useRef, useState } from "react";
import type { DateRangeInstance } from "@maple-design/ui-react/date-range";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeSelectedSummary() {
  const field = useRef<DateRangeInstance>(null);
  const [value, setValue] = useState<CalendarSelection>(["2026-12-10", "2026-12-15"]);
  const summary = Array.isArray(value) && value.length ? value.join(" 至 ") : "未选择日期";

  return <div>
    <MpDateRange ref={field} editMode="direct" rangeGrouping="endpoint" aria-label="配送日期"
      openTriggerTarget="icon" value={value} onValueChange={setValue} format="YYYY-MM-DD" valueFormat="YYYY-MM-DD"
      renderSelected={() => <strong role="status">{summary}</strong>} />
    <button type="button" onClick={() => field.current?.focus(1)}>聚焦结束日期</button>
  </div>;
}
