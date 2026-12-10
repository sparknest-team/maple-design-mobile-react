import { useState } from "react";

function recentDate(months: number) {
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
  return start;
}

const shortcuts = [
  { label: "Last 3 days", value: () => recentDate(0) },
  { label: "Last month", value: () => recentDate(1) },
  { label: "Last 6 months", value: () => recentDate(6) },
  { label: "Last year", value: () => recentDate(12) },
];

export default function DateFieldTools() {
  const [selected, setSelected] = useState("2025-01-15 09:00:00");
  const [viewport, setViewport] = useState("2025-01-01 00:00:00");
  const [notice, setNotice] = useState("");
  const [shortcut, setShortcut] = useState("");
  return <section>
    <MpDate editMode="popup" aria-label="Shortcut date and time" panelType="calendar" showTime inputEditable={false} disableConfirm={false}
      format="DD/MM/YYYY HH:mm:ss" valueFormat="YYYY-MM-DD HH:mm:ss"
      value={selected} onValueChange={value => setSelected(String(value ?? ""))}
      datePickerProps={{ pickerValue: viewport, shortcuts }}
      onPickerValueChange={(value, _dates, texts) => {
        if (typeof value === "string") setViewport(value);
        setNotice(String(texts));
      }}
      onSelectShortcut={item => setShortcut(String(item.label))} />
    <p>Selected date · {selected} / Controlled viewport · {viewport}</p>
    <p>Viewport event · {notice} / Shortcut event · {shortcut}</p>
    <p>Navigation preserves the selected date. Confirm to apply a shortcut.</p>
  </section>;
}
