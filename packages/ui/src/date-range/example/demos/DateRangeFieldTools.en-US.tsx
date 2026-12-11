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
  { label: "Last 3 days", value: () => recentRange(0) },
  { label: "Last month", value: () => recentRange(1) },
  { label: "Last 6 months", value: () => recentRange(6) },
  { label: "Last year", value: () => recentRange(12) },
];

export default function DateRangeFieldTools() {
  const [grouping, setGrouping] = useState<"part" | "endpoint">("part");
  const [selected, setSelected] = useState<CalendarSelection>(["2025-01-15 09:00:00", "2025-01-20 18:00:00"]);
  const [viewport, setViewport] = useState(["2025-01-01 00:00:00", "2025-02-01 00:00:00"]);
  const [notice, setNotice] = useState("");
  const [shortcut, setShortcut] = useState("");
  return <section>
    <div role="group" aria-label="Range selection mode">
      <MpButton size="sm" variant={grouping === "part" ? "tonal" : "text"} aria-pressed={grouping === "part"}
        onClick={() => setGrouping("part")}>Select in sequence</MpButton>
      <MpButton size="sm" variant={grouping === "endpoint" ? "tonal" : "text"} aria-pressed={grouping === "endpoint"}
        onClick={() => setGrouping("endpoint")}>Edit each endpoint</MpButton>
    </div>
    <MpDateRange editMode="popup" aria-label="Quick date range" panelType="calendar" rangeGrouping={grouping} showTime inputEditable={false} disableConfirm={false}
      format="DD/MM/YYYY HH:mm:ss" valueFormat="YYYY-MM-DD HH:mm:ss"
      value={selected} onValueChange={setSelected} pickerValue={viewport}
      onPickerValueChange={(value, _dates, texts) => {
        if (Array.isArray(value) && value.length === 2 && value.every((part): part is string => typeof part === "string")) setViewport(value);
        setNotice(String(texts));
      }}
      shortcuts={shortcuts} onSelectShortcut={item => setShortcut(String(item.label))} />
    <p>Selected range · {String(selected)} / Controlled viewport · {viewport.join(" – ")}</p>
    <p>Viewport event · {notice} / Shortcut event · {shortcut}</p>
    <p>Navigation preserves the selected range. Confirm to apply a shortcut.</p>
  </section>;
}
