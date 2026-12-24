import { useState } from "react";

function pastDate(months: number) {
  const target = new Date();
  if (months === 0) {
    target.setDate(target.getDate() - 3);
  } else {
    const day = target.getDate();
    target.setDate(1);
    target.setMonth(target.getMonth() - months);
    const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
    target.setDate(Math.min(day, lastDay));
  }
  return target;
}

function recentRange(months: number) {
  const end = new Date();
  const start = new Date(end);
  if (months === 0) {
    start.setDate(start.getDate() - 2);
  } else {
    start.setDate(1);
    start.setMonth(start.getMonth() - months);
    const lastDay = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate();
    start.setDate(Math.min(end.getDate(), lastDay));
  }
  return [start, end];
}

const shortcuts = [
  { label: "3 days ago", value: () => pastDate(0) },
  { label: "1 month ago", value: () => pastDate(1) },
  { label: "6 months ago", value: () => pastDate(6) },
  { label: "1 year ago", value: () => pastDate(12) },
];

const rangeShortcuts = [
  { label: "Last 3 days", value: () => recentRange(0) },
  { label: "Last month", value: () => recentRange(1) },
  { label: "Last 6 months", value: () => recentRange(6) },
  { label: "Last year", value: () => recentRange(12) },
];

export default function DatePanelTools() {
  const [grouping, setGrouping] = useState<"part" | "endpoint">("part");
  const [selected, setSelected] = useState("2025-01-15 09:00:00");
  const [viewport, setViewport] = useState("2025-01-01 00:00:00");

  return (
    <div>
      <p>Selected: {selected}; viewport: {viewport}</p>
      <MpDatePicker
        showTime
        disableConfirm={false}
        value={selected}
        onValueChange={value => setSelected(String(value ?? ""))}
        pickerValue={viewport}
        onPickerValueUpdate={value => {
          if (typeof value === "string") setViewport(value);
        }}
        shortcuts={shortcuts}
      />
      <p>Range shortcuts use the same confirmation and validation.</p>
      <MpRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="Range selection mode"
        value={grouping}
        options={[
          { label: "Select in sequence", value: "part" },
          { label: "Edit each endpoint", value: "endpoint" },
        ]}
        onValueChange={next => {
          if (next === "part" || next === "endpoint") setGrouping(next);
        }}
      />
      <MpDateRangePicker
        rangeGrouping={grouping}
        showTime
        defaultValue={["2025-01-10 09:00:00", "2025-01-15 09:00:00"]}
        shortcuts={rangeShortcuts}
        disableConfirm={false}
      />
    </div>
  );
}
