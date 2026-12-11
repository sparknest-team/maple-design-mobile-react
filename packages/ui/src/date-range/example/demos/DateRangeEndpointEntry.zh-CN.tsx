import { useRef, useState } from "react";
import type { DateRangeInstance } from "@maple-design/ui-react/date-range";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeEndpointEntry() {
  const field = useRef<DateRangeInstance>(null);
  const [value, setValue] = useState<CalendarSelection>(["2026-09-12", "2026-11-20"]);
  const [open, setOpen] = useState(false);
  return <div>
    <p>点按起止日期可编辑对应端点，也可以用按钮直接打开结束日期。</p>
    <MpDateRange ref={field} editMode="popup" rangeGrouping="endpoint" aria-label="配送日期范围"
      open={open} onOpenChange={setOpen} value={value} onValueChange={setValue} format="YYYY-MM-DD" valueFormat="YYYY-MM-DD" />
    <button type="button" onClick={() => field.current?.focus(1)}>编辑结束日期</button>
    <output>{Array.isArray(value) ? value.join(" 至 ") : ""}</output>
  </div>;
}
