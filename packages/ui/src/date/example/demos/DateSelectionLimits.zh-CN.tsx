import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateSelectionLimits() {
  const [limited, setLimited] = useState(true);
  const [firstDay, setFirstDay] = useState<0 | 1 | 6>(1);
  const [fieldValue, setFieldValue] = useState<CalendarSelection>("2025-02-12");
  const [panelValue, setPanelValue] = useState<CalendarSelection>("2025-02-12");
  const [view, setView] = useState<"calendar" | "picker">("calendar");
  const bounds = limited ? { min: "2025-02-01", max: "2025-02-28" } : {};

  return (
    <section>
      <label>
        <input type="checkbox" checked={limited} onChange={event => setLimited(event.target.checked)} /> 限定在 2025 年 2 月
      </label>
      <label>
        每周第一天{" "}
        <select value={firstDay} onChange={event => setFirstDay(event.target.value === "6" ? 6 : event.target.value === "0" ? 0 : 1)}>
          <option value="0">星期日</option>
          <option value="1">星期一</option>
          <option value="6">星期六</option>
        </select>
      </label>
      <label>
        面板样式{" "}
        <select value={view} onChange={event => setView(event.target.value === "picker" ? "picker" : "calendar")}>
          <option value="calendar">日历</option>
          <option value="picker">滚轮</option>
        </select>
      </label>
      <p>切换日期限制或每周第一天，已提交日期会保留。</p>
      <section aria-label="预约日期字段">
        <MpDate
          {...bounds}
          aria-label="预约日期字段"
          placeholder="预约日期字段"
          editMode="direct"
          value={fieldValue}
          onValueChange={setFieldValue}
          datePickerProps={{ dayStartOfWeek: firstDay }}
          panelType={view}
        />
        <p>已提交值 <output>{JSON.stringify(fieldValue)}</output></p>
      </section>
      <section aria-label="独立日期面板">
        <MpDatePicker
          {...bounds}
          value={panelValue}
          onValueChange={setPanelValue}
          dayStartOfWeek={firstDay}
          disableConfirm={false}
          presentation={view}
        />
        <p>已提交值 <output>{JSON.stringify(panelValue)}</output></p>
      </section>
    </section>
  );
}
