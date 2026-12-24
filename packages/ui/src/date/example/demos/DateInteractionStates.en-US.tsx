import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateInteractionStates() {
  const [value, setValue] = useState<CalendarSelection>("2026-10-23");
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [danger, setDanger] = useState(false);

  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox editMode="direct" checked={disabled} onValueChange={next => setDisabled(next === true)}>
          disabled
        </MpCheckbox>
        <MpCheckbox editMode="direct" checked={readOnly} onValueChange={next => setReadOnly(next === true)}>
          readonly
        </MpCheckbox>
        <MpCheckbox editMode="direct" checked={danger} onValueChange={next => setDanger(next === true)}>
          danger
        </MpCheckbox>
      </MpSpace>
      <MpDate
        aria-label="Interaction state date"
        editMode="popup"
        value={value}
        onValueChange={setValue}
        valueFormat="YYYY-MM-DD"
        disabled={disabled}
        readOnly={readOnly}
        status={danger ? "danger" : undefined}
      />
    </MpSpace>
  );
}
