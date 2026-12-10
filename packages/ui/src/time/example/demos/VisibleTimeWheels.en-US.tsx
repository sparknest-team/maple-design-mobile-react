import { useState } from "react";

export default function VisibleTimeWheels() {
  const [order, setOrder] = useState("hours-first");
  const [time, setTime] = useState<string | number | Date | null | undefined>("09:30:17");
  const fields = order === "seconds"
    ? (["second"] as const)
    : order === "minutes-first" ? (["minute", "hour"] as const) : (["hour", "minute"] as const);

  return <section style={{ display: "grid", gap: 12, maxWidth: 360 }}>
    <label>
      Visible wheel fields{" "}
      <select value={order} onChange={event => setOrder(event.currentTarget.value)}>
        <option value="hours-first">Hour, minute</option>
        <option value="minutes-first">Minute, hour</option>
        <option value="seconds">Second only</option>
      </select>
    </label>
    <MpTime editMode="direct" aria-label="Pickup time" format="HH:mm:ss"
      timeFields={fields} value={time} onValueChange={setTime} />
    <p>Saved time{" "}<output aria-label="Saved time">{String(time ?? "—")}</output></p>
  </section>;
}
