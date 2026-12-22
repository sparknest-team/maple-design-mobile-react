import { useState } from "react";
import type { DateInteractiveMode } from "@maple-design/ui-react/date";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DatePickerCalendar() {
  const [mode, setMode] = useState<DateInteractiveMode>("scroll");
  const [date, setDate] = useState<CalendarSelection>("2026-04-08");

  return (
    <MpSpace direction="column" align="stretch" size="lg">
      <MpRadioGroup
        aria-label="Panel interactive mode"
        variant="enclosed"
        size="sm"
        options={[
          { label: "Scroll months (scroll)", value: "scroll" },
          { label: "Paged month (page)", value: "page" },
          { label: "Week line (line)", value: "line" },
          { label: "Column wheel (picker)", value: "picker" },
        ]}
        value={mode}
        onValueChange={(next) => {
          if (next === "scroll" || next === "page" || next === "line" || next === "picker") setMode(next);
        }}
      />
      <MpDatePicker value={date} onValueChange={setDate} interactiveMode={mode} />
    </MpSpace>
  );
}
