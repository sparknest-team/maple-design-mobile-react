import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeInteractionStates() {
  const [value, setValue] = useState<CalendarSelection>(["2026-10-23", "2026-10-25"]);
  const [readonly, setReadonly] = useState(false);
  const [danger, setDanger] = useState(false);

  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox editMode="direct" checked={readonly} onValueChange={next => setReadonly(next === true)}>
          readonly
        </MpCheckbox>
        <MpCheckbox editMode="direct" checked={danger} onValueChange={next => setDanger(next === true)}>
          danger
        </MpCheckbox>
      </MpSpace>
      <MpDateRange
        aria-label="Interaction state comparison"
        editMode="popup"
        value={value}
        onValueChange={setValue}
        valueFormat="YYYY-MM-DD"
        readOnly={readonly}
        status={danger ? "danger" : undefined}
      />
    </MpSpace>
  );
}
