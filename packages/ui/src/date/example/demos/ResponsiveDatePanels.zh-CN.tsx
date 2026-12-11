import { useState } from "react";

const types = [
  { value: "date", label: "日" },
  { value: "month", label: "月" },
  { value: "year", label: "年" },
] as const;
const presentations = [
  { value: "calendar", label: "日历" },
  { value: "calendarPicker", label: "日历与滚轮" },
  { value: "picker", label: "滚轮" },
] as const;
const dateShortcuts = [{ label: "十月工作日", value: "2026-10-20 09:30:00" }];
const rangeShortcuts = [{ label: "十月工作日区间", value: ["2026-10-20 09:30:00", "2026-10-22 18:00:00"] }];

export default function ResponsiveDatePanels() {
  const [precision, setPrecision] = useState(0);
  const [layout, setLayout] = useState(1);
  const [date, setDate] = useState("2026-10-12 09:30:00");
  const [range, setRange] = useState(["2026-10-12 09:30:00", "2026-10-13 18:00:00"]);
  const type = types[precision].value;
  const presentation = presentations[layout].value;

  return <section aria-label="响应式日期面板">
    <label>日期精度{" "}
      <select value={type} onChange={event => setPrecision(event.currentTarget.selectedIndex)}>
        {types.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </label>
    <section aria-label="独立日期与范围面板">
      <MpDatePicker key={"date-" + type} type={type} disableConfirm={false} presentation="calendar" />
      <MpDateRangePicker key={"range-" + type} type={type} disableConfirm={false} presentation="calendar" />
    </section>
    <label>时间呈现方式{" "}
      <select value={presentation} onChange={event => setLayout(event.currentTarget.selectedIndex)}>
        {presentations.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </label>
    <section aria-label="独立日期时间面板">
      <MpDatePicker value={date} showTime shortcuts={dateShortcuts} presentation={presentation}
        disableConfirm={false} onValueChange={value => { if (typeof value === "string") setDate(value); }} />
      <output aria-label="已保存日期时间">{date}</output>
    </section>
    <section aria-label="独立日期时间范围面板">
      <MpDateRangePicker value={range} showTime shortcuts={rangeShortcuts} presentation={presentation}
        disableConfirm={false} onValueChange={value => {
          if (Array.isArray(value) && value.every((part): part is string => typeof part === "string")) setRange(value);
        }} />
      <output aria-label="已保存日期时间范围">{range.join(" – ")}</output>
    </section>
  </section>;
}
