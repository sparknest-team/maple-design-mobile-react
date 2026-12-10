import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateFieldIcons() {
  const [value, setValue] = useState<CalendarSelection>("2026-12-10");

  return <div>
    <MpDate editMode="direct" value={value} onValueChange={setValue}
      openTriggerTarget="icon" placeholder={"选择日期"} aria-label="取件日期"
      format="YYYY-MM-DD" valueFormat="YYYY-MM-DD" clearable emptyValue={null}
      renderSuffixIcon={({focus, popupOpen}) => <span aria-hidden="true" style={{fontWeight: focus ? 700 : 400}}>
        {popupOpen ? "▾" : "▸"}
      </span>}
      renderClearIcon={({buttonProps}) => <button {...buttonProps} aria-label="清除取件日期">×</button>} />
    <output>{value === null ? "未选择" : JSON.stringify(value)}</output>
  </div>;
}
