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
  { label: "三天前", value: () => pastDate(0) },
  { label: "一个月前", value: () => pastDate(1) },
  { label: "半年前", value: () => pastDate(6) },
  { label: "一年前", value: () => pastDate(12) },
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
        aria-label="快捷日期时间"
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
      <p>选择模型：{selected}；受控视口：{viewport}</p>
      <p>视口通知：{notice}；快捷项通知：{shortcutNotice}</p>
      <p>翻月时保留已选日期。快捷项先选择草稿，确认后提交。</p>
    </div>
  );
}
