import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeInteractionStates() {
  const [value, setValue] = useState<CalendarSelection>(["2026-10-23", "2026-10-25"]);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [error, setError] = useState(false);

  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox editMode="direct" checked={disabled} onValueChange={next => setDisabled(next === true)}>
          disabled
        </MpCheckbox>
        <MpCheckbox editMode="direct" checked={readOnly} onValueChange={next => setReadOnly(next === true)}>
          readonly
        </MpCheckbox>
        <MpCheckbox editMode="direct" checked={error} onValueChange={next => setError(next === true)}>
          error
        </MpCheckbox>
      </MpSpace>
      <MpDateRange
        aria-label="Interaction state test date range"
        editMode="popup"
        value={value}
        onValueChange={setValue}
        valueFormat="YYYY-MM-DD"
        disabled={disabled}
        readOnly={readOnly}
        status={error ? "danger" : undefined}
      />
      <p>Current value: <output>{Array.isArray(value) && value.length ? value.join(" ~ ") : "None"}</output></p>
    </MpSpace>
  );
}
