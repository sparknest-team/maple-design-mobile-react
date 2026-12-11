import { useState } from "react";

const initialTime = () => new Date(2026, 8, 23, 13, 5, 9);
type TimeValue = string | number | Date | null | undefined;

export default function TimeModelFormats() {
  const [date, setDate] = useState<TimeValue>(initialTime);
  const [timestamp, setTimestamp] = useState<TimeValue>(() => initialTime().getTime());
  const [literal, setLiteral] = useState<TimeValue>("时间 09:30");

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%", maxWidth: 360 }}>
      <p style={{ margin: 0 }}>Date 和时间戳按本地时间反显；选择后返回格式化字符串。</p>
      <MpTime editMode="direct" inputEditable aria-label="本地 Date 对象" format="hh:mm A" value={date} onValueChange={setDate} />
      <span>当前模型: <output aria-label="Date 模型">{date instanceof Date ? date.toLocaleTimeString("zh-CN") : String(date ?? "—")}</output></span>
      <MpTime editMode="direct" inputEditable aria-label="毫秒时间戳" format="HH:mm:ss" value={timestamp} onValueChange={setTimestamp} />
      <span>时间戳模型: <output aria-label="时间戳模型">{String(timestamp ?? "—")}</output></span>
      <MpTime editMode="direct" inputEditable aria-label="带固定文字的时间" format="[时间] HH:mm" value={literal} onValueChange={setLiteral} />
      <span>固定文字格式: <output aria-label="固定文字格式的模型">{String(literal ?? "—")}</output></span>
    </MpSpace>
  );
}
