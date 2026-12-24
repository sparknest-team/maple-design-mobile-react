import { useState } from "react";
import type { DateShortcut } from "@maple-design/ui-react/date";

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

const shortcuts: DateShortcut[] = [
  { label: "3 days ago", value: () => pastDate(0) },
  { label: "1 month ago", value: () => pastDate(1) },
  { label: "6 months ago", value: () => pastDate(6) },
  { label: "1 year ago", value: () => pastDate(12) },
];

export default function DateFieldTools() {
  const [selected, setSelected] = useState("2025-01-15 09:00:00");
  const [viewport, setViewport] = useState("2025-01-01 00:00:00");
  const [notice, setNotice] = useState("");
  const [shortcutNotice, setShortcutNotice] = useState("");

  return (
    <div>
      <MpDate
        editMode="popup"
        aria-label="Shortcut date and time"
        showTime
        inputEditable={false}
        format="DD/MM/YYYY HH:mm:ss"
        valueFormat="YYYY-MM-DD HH:mm:ss"
        value={selected}
        onValueChange={value => setSelected(String(value ?? ""))}
        datePickerProps={{ pickerValue: viewport, shortcuts }}
        onPickerValueUpdate={value => {
          if (typeof value === "string") setViewport(value);
        }}
        onPickerValueChange={(_value, _dates, texts) => {
          setNotice(String(texts));
        }}
        onSelectShortcut={shortcut => setShortcutNotice(String(shortcut.label))}
      />
      <p>Selected model: {selected}; Controlled viewport: {viewport}</p>
      <p>Viewport event: {notice}; Shortcut event: {shortcutNotice}</p>
      <p>Navigation does not change selection. Shortcuts select a draft; Confirm commits it.</p>
    </div>
  );
}
