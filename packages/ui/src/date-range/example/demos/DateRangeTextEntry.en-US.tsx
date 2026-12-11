import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeTextEntry() {
  const [range, setRange] = useState<CalendarSelection>(["2025-01-15", "2025-01-20"]);
  const [panelOnly, setPanelOnly] = useState(false);

  return (
    <MpSpace direction="column" size="md">
      <p>Type DD/MM/YYYY and press Enter or blur to commit. Invalid or out-of-range input restores the saved value.</p>
      <MpSpace align="center">
        <MpSwitch editMode="direct" aria-label="Panel selection only" value={panelOnly} onValueChange={next => setPanelOnly(next === true)} />
        <span>Panel only: {String(panelOnly)}</span>
      </MpSpace>
      <MpDateRange
        editMode="direct"
        aria-label="Delivery date range"
        placeholder={["Start date", "End date"]}
        value={range}
        onValueChange={setRange}
        format="DD/MM/YYYY"
        valueFormat="YYYY-MM-DD"
        disabled={[true, false]}
        inputEditable={!panelOnly}
      />
      <p>Start locked; end cannot precede start: <output>{JSON.stringify(range)}</output></p>
    </MpSpace>
  );
}
