import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangePickerEndpointLock() {
  const [value, setValue] = useState<CalendarSelection>(["2026-09-10", "2026-09-15"]);
  const [lockStart, setLockStart] = useState(true);
  const [lockEnd, setLockEnd] = useState(false);
  const [confirms, setConfirms] = useState(0);
  const [selections, setSelections] = useState(0);

  return (
    <MpSpace direction="column" size="md">
      <p>Local dates: lock one endpoint, edit the other and confirm. Locking both endpoints blocks selection. Lock changes do not submit drafts.</p>
      <MpSpace wrap>
        <MpCheckbox editMode="direct" checked={lockStart} onValueChange={next => setLockStart(next === true)}>
          Lock start
        </MpCheckbox>
        <MpCheckbox editMode="direct" checked={lockEnd} onValueChange={next => setLockEnd(next === true)}>
          Lock end
        </MpCheckbox>
        <MpButton size="sm" variant="outline" onClick={() => setValue(["2026-09-18", "2026-09-22"])}>
          External range 18~22
        </MpButton>
      </MpSpace>
      <MpDateRangePicker
        rangeGrouping="endpoint"
        value={value}
        onValueChange={setValue}
        presentation="calendar"
        disableConfirm={false}
        disabled={[lockStart, lockEnd]}
        onSelect={() => setSelections(n => n + 1)}
        onConfirm={() => setConfirms(n => n + 1)}
      />
      <p role="status">Selections: {selections}; Confirmations: {confirms}</p>
      <output>{JSON.stringify(value)}</output>
    </MpSpace>
  );
}
