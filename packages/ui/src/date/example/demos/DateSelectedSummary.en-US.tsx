import { useRef, useState } from "react";
import type { DateInstance } from "@maple-design/ui-react/date";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateSelectedSummary() {
  const field = useRef<DateInstance>(null);
  const [value, setValue] = useState<CalendarSelection>("2026-12-10");
  const summary = typeof value === "string" && value ? value : "No dates selected";

  return <div>
    <MpDate ref={field} editMode="direct" aria-label="Pickup date"
      openTriggerTarget="icon" value={value} onValueChange={setValue} format="YYYY-MM-DD" valueFormat="YYYY-MM-DD"
      renderSelected={() => <strong role="status">{summary}</strong>} />
    <button type="button" onClick={() => field.current?.focus()}>Focus the date button</button>
  </div>;
}
