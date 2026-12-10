import { useState } from "react";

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

const rangeShortcuts = [
  { label: "最近三天", value: () => recentRange(0) },
  { label: "最近一个月", value: () => recentRange(1) },
  { label: "最近半年", value: () => recentRange(6) },
  { label: "最近一年", value: () => recentRange(12) },
];

const shortcuts = rangeShortcuts.map(({ label, value }) => ({ label, value: () => value()[0] }));

export default function DatePanelTools() {
  const [selected, setSelected] = useState("2025-01-15 09:00:00");
  const [viewport, setViewport] = useState("2025-01-01 00:00:00");
  const [grouping, setGrouping] = useState<"part" | "endpoint">("part");
  return <section>
    <p>选择值 · {selected} / 日历视口 · {viewport}</p>
    <MpDatePicker showTime disableConfirm={false} presentation="calendar"
      value={selected} onValueChange={value => setSelected(String(value ?? ""))}
      pickerValue={viewport} onPickerValueChange={value => {
        if (typeof value === "string") setViewport(value);
      }} shortcuts={shortcuts} />
    <p>范围快捷项也会在确认时提交。</p>
    <div role="group" aria-label="起止选择模式">
      <MpButton size="sm" variant={grouping === "part" ? "tonal" : "text"} aria-pressed={grouping === "part"}
        onClick={() => setGrouping("part")}>依次选择起止</MpButton>
      <MpButton size="sm" variant={grouping === "endpoint" ? "tonal" : "text"} aria-pressed={grouping === "endpoint"}
        onClick={() => setGrouping("endpoint")}>分别编辑起止</MpButton>
    </div>
    <MpDateRangePicker showTime disableConfirm={false} presentation="calendar" rangeGrouping={grouping}
      defaultValue={["2025-01-10 09:00:00", "2025-01-15 09:00:00"]} shortcuts={rangeShortcuts} />
  </section>;
}
