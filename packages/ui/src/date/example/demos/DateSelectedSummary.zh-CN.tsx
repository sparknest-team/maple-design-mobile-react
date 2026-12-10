import { useRef, useState } from "react";
import type { DateInstance } from "@maple-design/ui-react/date";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateSelectedSummary() {
  const field = useRef<DateInstance>(null);
  const [value, setValue] = useState<CalendarSelection>("2026-12-10");
  const summary = typeof value === "string" && value ? value : "未选择日期";

  return <div>
    <MpDate ref={field} editMode="direct" aria-label="取件日期"
      openTriggerTarget="icon" value={value} onValueChange={setValue} format="YYYY-MM-DD" valueFormat="YYYY-MM-DD"
      renderSelected={() => <strong role="status">{summary}</strong>} />
    <button type="button" onClick={() => field.current?.focus()}>聚焦日期按钮</button>
  </div>;
}
