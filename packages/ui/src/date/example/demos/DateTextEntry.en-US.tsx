import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateTextEntry() {
  const [value, setValue] = useState<CalendarSelection>("2025-01-15");
  const [range, setRange] = useState<CalendarSelection>(["2025-01-15", "2025-01-20"]);
  const [panelOnly, setPanelOnly] = useState(false);

  return (
    <div>
      <p>Type DD/MM/YYYY and commit with Enter or blur. Invalid or out-of-bounds text returns to the model.</p>
      <MpDate
        aria-label="Enter date"
        editMode="direct"
        value={value}
        onValueChange={setValue}
        format="DD/MM/YYYY"
        min="2025-01-10"
        max="2025-01-25"
        inputEditable={!panelOnly}
      />
      <p>Model: {String(value ?? "")}</p>
      <MpSwitch editMode="direct" aria-label="Panel-only selection" value={panelOnly} onValueChange={(next) => setPanelOnly(next === true)} />
      <p>Panel-only selection: {String(panelOnly)}</p>
      <MpDateRange
        aria-label="Enter date range"
        editMode="direct"
        value={range}
        onValueChange={setRange}
        format="DD/MM/YYYY"
        disabled={[true, false]}
        inputEditable={!panelOnly}
      />
      <p>Start is locked; end cannot precede it: {JSON.stringify(range)}</p>
    </div>
  );
}
