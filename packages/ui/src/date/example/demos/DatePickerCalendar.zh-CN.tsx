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
        aria-label="面板交互模式"
        variant="enclosed"
        size="sm"
        options={[
          { label: "多月滚动 (scroll)", value: "scroll" },
          { label: "翻页月历 (page)", value: "page" },
          { label: "单周行 (line)", value: "line" },
          { label: "列式滚轮 (picker)", value: "picker" },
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
