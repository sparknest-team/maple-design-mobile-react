import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateInteractionStates() {
  const [value, setValue] = useState<CalendarSelection>("2026-10-23");
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [error, setError] = useState(false);

  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox editMode="direct" checked={disabled} onValueChange={next => setDisabled(next === true)}>
          Disabled
        </MpCheckbox>
        <MpCheckbox editMode="direct" checked={readOnly} onValueChange={next => setReadOnly(next === true)}>
          Read-only
        </MpCheckbox>
        <MpCheckbox editMode="direct" checked={error} onValueChange={next => setError(next === true)}>
          Error
        </MpCheckbox>
      </MpSpace>
      <MpDate
        aria-label="Interaction state date"
        editMode="direct"
        value={value}
        onValueChange={setValue}
        valueFormat="YYYY-MM-DD"
        disabled={disabled}
        readOnly={readOnly}
        status={error ? "danger" : undefined}
      />
      <p>Current value: <output>{String(value || "None")}</output></p>
    </MpSpace>
  );
}
