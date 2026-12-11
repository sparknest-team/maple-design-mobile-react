import { useState } from "react";

const types = [
  { value: "date", label: "Day" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year" },
] as const;
const presentations = [
  { value: "calendar", label: "Calendar" },
  { value: "calendarPicker", label: "Calendar and wheels" },
  { value: "picker", label: "Wheels" },
] as const;
const dateShortcuts = [{ label: "October workday", value: "2026-10-20 09:30:00" }];
const rangeShortcuts = [{ label: "October workdays", value: ["2026-10-20 09:30:00", "2026-10-22 18:00:00"] }];

export default function ResponsiveDatePanels() {
  const [precision, setPrecision] = useState(0);
  const [layout, setLayout] = useState(1);
  const [date, setDate] = useState("2026-10-12 09:30:00");
  const [range, setRange] = useState(["2026-10-12 09:30:00", "2026-10-13 18:00:00"]);
  const type = types[precision].value;
  const presentation = presentations[layout].value;

  return <section aria-label="Responsive date panels">
    <label>Date precision{" "}
      <select value={type} onChange={event => setPrecision(event.currentTarget.selectedIndex)}>
        {types.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </label>
    <section aria-label="Standalone date and range panels">
      <MpDatePicker key={"date-" + type} type={type} disableConfirm={false} presentation="calendar" />
      <MpDateRangePicker key={"range-" + type} type={type} disableConfirm={false} presentation="calendar" />
    </section>
    <label>Time presentation{" "}
      <select value={presentation} onChange={event => setLayout(event.currentTarget.selectedIndex)}>
        {presentations.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </label>
    <section aria-label="Standalone date-time panel">
      <MpDatePicker value={date} showTime shortcuts={dateShortcuts} presentation={presentation}
        disableConfirm={false} onValueChange={value => { if (typeof value === "string") setDate(value); }} />
      <output aria-label="Saved date and time">{date}</output>
    </section>
    <section aria-label="Standalone date-time range panel">
      <MpDateRangePicker value={range} showTime shortcuts={rangeShortcuts} presentation={presentation}
        disableConfirm={false} onValueChange={value => {
          if (Array.isArray(value) && value.every((part): part is string => typeof part === "string")) setRange(value);
        }} />
      <output aria-label="Saved date-time range">{range.join(" – ")}</output>
    </section>
  </section>;
}
