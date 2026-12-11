import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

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
  { label: "最近三天", value: () => recentRange(0) },
  { label: "最近一个月", value: () => recentRange(1) },
  { label: "最近半年", value: () => recentRange(6) },
  { label: "最近一年", value: () => recentRange(12) },
];

export default function DateRangeFieldTools() {
  const [grouping, setGrouping] = useState<"part" | "endpoint">("part");
  const [selected, setSelected] = useState<CalendarSelection>(["2025-01-15 09:00:00", "2025-01-20 18:00:00"]);
  const [viewport, setViewport] = useState(["2025-01-01 00:00:00", "2025-02-01 00:00:00"]);
  const [notice, setNotice] = useState("");
  const [shortcut, setShortcut] = useState("");
  return <section>
    <div role="group" aria-label="起止选择模式">
      <MpButton size="sm" variant={grouping === "part" ? "tonal" : "text"} aria-pressed={grouping === "part"}
        onClick={() => setGrouping("part")}>依次选择起止</MpButton>
      <MpButton size="sm" variant={grouping === "endpoint" ? "tonal" : "text"} aria-pressed={grouping === "endpoint"}
        onClick={() => setGrouping("endpoint")}>分别编辑起止</MpButton>
    </div>
    <MpDateRange editMode="popup" aria-label="快捷日期范围" panelType="calendar" rangeGrouping={grouping} showTime inputEditable={false} disableConfirm={false}
      format="DD/MM/YYYY HH:mm:ss" valueFormat="YYYY-MM-DD HH:mm:ss"
      value={selected} onValueChange={setSelected} pickerValue={viewport}
      onPickerValueChange={(value, _dates, texts) => {
        if (Array.isArray(value) && value.length === 2 && value.every((part): part is string => typeof part === "string")) setViewport(value);
        setNotice(String(texts));
      }}
      shortcuts={shortcuts} onSelectShortcut={item => setShortcut(String(item.label))} />
    <p>选择模型 · {String(selected)} / 受控视口 · {viewport.join(" – ")}</p>
    <p>视口通知 · {notice} / 快捷项通知 · {shortcut}</p>
    <p>翻月时保留已选日期。快捷项先选择草稿，确认后提交。</p>
  </section>;
}
