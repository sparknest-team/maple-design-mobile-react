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
  { label: "最近三天", value: () => recentDate(0) },
  { label: "最近一个月", value: () => recentDate(1) },
  { label: "最近半年", value: () => recentDate(6) },
  { label: "最近一年", value: () => recentDate(12) },
];

export default function DateFieldTools() {
  const [selected, setSelected] = useState("2025-01-15 09:00:00");
  const [viewport, setViewport] = useState("2025-01-01 00:00:00");
  const [notice, setNotice] = useState("");
  const [shortcut, setShortcut] = useState("");
  return <section>
    <MpDate editMode="popup" aria-label="快捷日期时间" panelType="calendar" showTime inputEditable={false} disableConfirm={false}
      format="DD/MM/YYYY HH:mm:ss" valueFormat="YYYY-MM-DD HH:mm:ss"
      value={selected} onValueChange={value => setSelected(String(value ?? ""))}
      datePickerProps={{ pickerValue: viewport, shortcuts }}
      onPickerValueChange={(value, _dates, texts) => {
        if (typeof value === "string") setViewport(value);
        setNotice(String(texts));
      }}
      onSelectShortcut={item => setShortcut(String(item.label))} />
    <p>选择模型 · {selected} / 受控视口 · {viewport}</p>
    <p>视口通知 · {notice} / 快捷项通知 · {shortcut}</p>
    <p>翻月时保留已选日期。快捷项先选择草稿，确认后提交。</p>
  </section>;
}
