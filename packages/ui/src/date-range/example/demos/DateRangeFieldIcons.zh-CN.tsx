import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeFieldIcons() {
  const [value, setValue] = useState<CalendarSelection>(["2026-12-10", "2026-12-15"]);

  return <div>
    <MpDateRange editMode="direct" value={value} onValueChange={setValue}
      openTriggerTarget="icon" placeholder={["开始日期", "结束日期"]} aria-label="配送日期"
      format="YYYY-MM-DD" valueFormat="YYYY-MM-DD" clearable emptyValue={null}
      renderSuffixIcon={({focus, popupOpen}) => <span aria-hidden="true" style={{fontWeight: focus ? 700 : 400}}>
        {popupOpen ? "▾" : "▸"}
      </span>}
      renderClearIcon={({buttonProps}) => <button {...buttonProps} aria-label="清除配送日期">×</button>} />
    <output>{value === null ? "未选择" : JSON.stringify(value)}</output>
  </div>;
}
