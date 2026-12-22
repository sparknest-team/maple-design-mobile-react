import { useState } from "react";

export default function VisibleTimeWheels() {
  const [order, setOrder] = useState("hours-first");
  const [time, setTime] = useState<string | number | Date | null | undefined>("09:30:17");
  const fields = order === "seconds"
    ? (["second"] as const)
    : order === "minutes-first" ? (["minute", "hour"] as const) : (["hour", "minute"] as const);

  return <section style={{ display: "grid", gap: 12, maxWidth: 360 }}>
    <MpRadio.Group
      variant="enclosed"
      size="sm"
      aria-label="显示的滚轮列"
      value={order}
      options={[
        { label: "时、分", value: "hours-first" },
        { label: "分、时", value: "minutes-first" },
        { label: "仅秒", value: "seconds" },
      ]}
      onValueChange={next => {
        if (typeof next === "string") setOrder(next);
      }}
    />
    <MpTime editMode="direct" aria-label="取件时间" format="HH:mm:ss"
      timeFields={fields} value={time} onValueChange={setTime} />
    <p>已保存时间{" "}<output aria-label="已保存时间">{String(time ?? "—")}</output></p>
  </section>;
}
