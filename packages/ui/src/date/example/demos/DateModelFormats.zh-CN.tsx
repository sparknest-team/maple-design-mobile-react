import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateModelFormats() {
  const [timestamp, setTimestamp] = useState<CalendarSelection>(() => new Date(2026, 8, 15).getTime());
  const [date, setDate] = useState<CalendarSelection>(() => new Date(2026, 8, 16));

  return (
    <section aria-label="日期模型格式">
      <MpDate aria-label="毫秒时间戳日期" editMode="direct" inputEditable value={timestamp}
        onValueChange={setTimestamp} valueFormat="timestamp" format="DD/MM/YYYY"
        emptyValues={[0]} emptyValue={0} clearable placeholder="请选择日期" />
      <p>时间戳模型 <output>{String(timestamp ?? "")}</output></p>
      <MpDate aria-label="日期对象" editMode="direct" inputEditable value={date}
        onValueChange={setDate} clearable={false} valueFormat="Date" format="YYYY-MM-DD" />
      <p>日期对象模型 <output>{date instanceof Date ? date.toLocaleDateString("zh-CN") : String(date ?? "")}</output></p>
    </section>
  );
}
