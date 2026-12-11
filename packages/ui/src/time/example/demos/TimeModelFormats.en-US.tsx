import { useState } from "react";

const initialTime = () => new Date(2026, 8, 23, 13, 5, 9);
type TimeValue = string | number | Date | null | undefined;

export default function TimeModelFormats() {
  const [date, setDate] = useState<TimeValue>(initialTime);
  const [timestamp, setTimestamp] = useState<TimeValue>(() => initialTime().getTime());
  const [literal, setLiteral] = useState<TimeValue>("Time 09:30");

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%", maxWidth: 360 }}>
      <p style={{ margin: 0 }}>Date and timestamp inputs use local time. After selection, the model is a formatted string.</p>
      <MpTime editMode="direct" inputEditable aria-label="Local Date" format="hh:mm A" value={date} onValueChange={setDate} />
      <span>Current model: <output aria-label="Date model">{date instanceof Date ? date.toLocaleTimeString("en-US") : String(date ?? "—")}</output></span>
      <MpTime editMode="direct" inputEditable aria-label="Millisecond timestamp" format="HH:mm:ss" value={timestamp} onValueChange={setTimestamp} />
      <span>Timestamp model: <output aria-label="Timestamp model">{String(timestamp ?? "—")}</output></span>
      <MpTime editMode="direct" inputEditable aria-label="Time with literal text" format="[Time] HH:mm" value={literal} onValueChange={setLiteral} />
      <span>Literal format: <output aria-label="Literal format model">{String(literal ?? "—")}</output></span>
    </MpSpace>
  );
}
