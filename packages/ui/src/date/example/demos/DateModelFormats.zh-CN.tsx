import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateModelFormats() {
  const [timestamp, setTimestamp] = useState<CalendarSelection>(() => new Date(2026, 8, 15).getTime());
  const [objectValue, setObjectValue] = useState<CalendarSelection>(() => new Date(2026, 8, 16));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <MpDate
        editMode="popup"
        aria-label="时间戳日期"
        value={timestamp}
        onValueChange={setTimestamp}
        valueFormat="timestamp"
        format="DD/MM/YYYY"
      />
      <p style={{ margin: 0 }}>时间戳模型：{String(timestamp ?? "")}</p>
      <MpDate
        editMode="popup"
        aria-label="Date 对象日期"
        value={objectValue}
        onValueChange={setObjectValue}
        valueFormat="Date"
        format="YYYY年MM月DD日"
      />
      <p style={{ margin: 0 }}>Date 对象模型：{String(objectValue ?? "")}</p>
    </div>
  );
}
