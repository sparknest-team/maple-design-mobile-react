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

const shortcuts = [
  { label: "3 days ago", value: () => pastDate(0) },
  { label: "1 month ago", value: () => pastDate(1) },
  { label: "6 months ago", value: () => pastDate(6) },
  { label: "1 year ago", value: () => pastDate(12) },
];

export default function DateFieldTools() {
  const [selected, setSelected] = useState("2025-01-15 09:00:00");
  const [viewport, setViewport] = useState("2025-01-01 00:00:00");
  const [notice, setNotice] = useState("");
  const [shortcut, setShortcut] = useState("");
  return <section>
    <MpDate editMode="popup" aria-label="Shortcut date and time" showTime inputEditable={false} disableConfirm={false}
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
