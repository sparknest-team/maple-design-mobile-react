import { useRef, useState } from "react";
import type { DateRangeInstance } from "@maple-design/ui-react/date-range";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeEndpointEntry() {
  const field = useRef<DateRangeInstance>(null);
  const [value, setValue] = useState<CalendarSelection>(["2026-09-12", "2026-11-20"]);
  const [open, setOpen] = useState(false);
  return <div>
    <p>Open either date to edit that endpoint, or use the button to go straight to the end date.</p>
    <MpDateRange ref={field} editMode="popup" rangeGrouping="endpoint" aria-label="Delivery window"
      open={open} onOpenChange={setOpen} value={value} onValueChange={setValue} format="YYYY-MM-DD" valueFormat="YYYY-MM-DD" />
    <button type="button" onClick={() => field.current?.focus(1)}>Edit end date</button>
    <output>{Array.isArray(value) ? value.join(" to ") : ""}</output>
  </div>;
}
