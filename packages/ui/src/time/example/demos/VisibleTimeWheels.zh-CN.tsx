import { useState } from "react";

export default function VisibleTimeWheels() {
  const [order, setOrder] = useState("hours-first");
  const [time, setTime] = useState<string | number | Date | null | undefined>("09:30:17");
  const fields = order === "seconds"
    ? (["second"] as const)
    : order === "minutes-first" ? (["minute", "hour"] as const) : (["hour", "minute"] as const);

  return <section style={{ display: "grid", gap: 12, maxWidth: 360 }}>
    <label>
      显示的滚轮列{" "}
      <select value={order} onChange={event => setOrder(event.currentTarget.value)}>
        <option value="hours-first">时、分</option>
        <option value="minutes-first">分、时</option>
        <option value="seconds">仅秒</option>
      </select>
    </label>
    <MpTime editMode="direct" aria-label="取件时间" format="HH:mm:ss"
      timeFields={fields} value={time} onValueChange={setTime} />
    <p>已保存时间{" "}<output aria-label="已保存时间">{String(time ?? "—")}</output></p>
  </section>;
}
