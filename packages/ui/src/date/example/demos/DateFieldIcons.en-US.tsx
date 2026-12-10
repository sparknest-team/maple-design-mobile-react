import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateFieldIcons() {
  const [value, setValue] = useState<CalendarSelection>("2026-12-10");

  return <div>
    <MpDate editMode="direct" value={value} onValueChange={setValue}
      openTriggerTarget="icon" placeholder={"Choose a date"} aria-label="Pickup date"
      format="YYYY-MM-DD" valueFormat="YYYY-MM-DD" clearable emptyValue={null}
      renderSuffixIcon={({focus, popupOpen}) => <span aria-hidden="true" style={{fontWeight: focus ? 700 : 400}}>
        {popupOpen ? "▾" : "▸"}
      </span>}
      renderClearIcon={({buttonProps}) => <button {...buttonProps} aria-label="Clear pickup date">×</button>} />
    <output>{value === null ? "No dates selected" : JSON.stringify(value)}</output>
  </div>;
}
