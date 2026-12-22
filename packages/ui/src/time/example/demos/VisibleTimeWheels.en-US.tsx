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
      aria-label="Visible wheel fields"
      value={order}
      options={[
        { label: "Hour, minute", value: "hours-first" },
        { label: "Minute, hour", value: "minutes-first" },
        { label: "Second only", value: "seconds" },
      ]}
      onValueChange={next => {
        if (typeof next === "string") setOrder(next);
      }}
    />
    <MpTime editMode="direct" aria-label="Pickup time" format="HH:mm:ss"
      timeFields={fields} value={time} onValueChange={setTime} />
    <p>Saved time{" "}<output aria-label="Saved time">{String(time ?? "—")}</output></p>
  </section>;
}
