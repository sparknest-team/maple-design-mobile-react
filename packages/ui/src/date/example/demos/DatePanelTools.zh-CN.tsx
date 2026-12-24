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
  { label: "三天前", value: () => pastDate(0) },
  { label: "一个月前", value: () => pastDate(1) },
  { label: "半年前", value: () => pastDate(6) },
  { label: "一年前", value: () => pastDate(12) },
];

const rangeShortcuts = [
  { label: "最近三天", value: () => recentRange(0) },
  { label: "最近一个月", value: () => recentRange(1) },
  { label: "最近半年", value: () => recentRange(6) },
  { label: "最近一年", value: () => recentRange(12) },
];

export default function DatePanelTools() {
  const [grouping, setGrouping] = useState<"part" | "endpoint">("part");
  const [selected, setSelected] = useState("2025-01-15 09:00:00");
  const [viewport, setViewport] = useState("2025-01-01 00:00:00");

  return (
    <div>
      <p>选择值：{selected}；视口：{viewport}</p>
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
      <p>范围快捷项走同一套确认与校验。</p>
      <MpRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="起止选择模式"
        value={grouping}
        options={[
          { label: "依次选择起止", value: "part" },
          { label: "分别编辑起止", value: "endpoint" },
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
