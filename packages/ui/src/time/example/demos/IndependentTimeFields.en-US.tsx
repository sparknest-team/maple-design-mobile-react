import { useState } from "react";

type TimeValue = string | number | Date | undefined;

export default function IndependentTimeFields() {
  const [lastEvent, setLastEvent] = useState("—");
  const [readOnly, setReadOnly] = useState(false);
  const [start, setStart] = useState<TimeValue | null>("09:00:00");
  const [end, setEnd] = useState<TimeValue | null>("18:00:00");
  const [range, setRange] = useState<TimeValue[] | null | undefined>(["09:00:00", "18:00:00"]);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%", maxWidth: 360 }}>
      <MpCheckbox checked={readOnly} onValueChange={v => setReadOnly(v === true)}>
        Readonly fields remain focusable
      </MpCheckbox>
      <MpInput aria-label="Order note" placeholder="Press Enter here: time popups should not open" />
      <small aria-live="polite">{lastEvent}</small>
      <p style={{ margin: 0 }}>Open and cancel each field in sequence. Drafts remain independent.</p>
      <MpTime
        editMode="direct"
        readOnly={readOnly}
        format="HH:mm:ss"
        aria-label="Shift start"
        placeholder="Start"
        value={start}
        onValueChange={setStart}
        onFocus={() => setLastEvent("start: focus")}
        onBlur={() => setLastEvent("start: blur")}
      />
      <MpTime
        editMode="direct"
        readOnly={readOnly}
        format="HH:mm:ss"
        aria-label="Shift end"
        placeholder="End"
        value={end}
        onValueChange={setEnd}
        onFocus={() => setLastEvent("end: focus")}
        onBlur={() => setLastEvent("end: blur")}
      />
      <MpTimeRange
        editMode="direct"
        readOnly={readOnly}
        format="HH:mm:ss"
        placeholder={["Window start", "Window end"]}
        value={range}
        onValueChange={setRange}
        onFocus={() => setLastEvent("range: focus")}
        onBlur={() => setLastEvent("range: blur")}
      />
      <div aria-live="polite">
        <div>Saved start <output aria-label="Saved start">{String(start ?? "—")}</output></div>
        <div>Saved end <output aria-label="Saved end">{String(end ?? "—")}</output></div>
        <div>Saved delivery window <output aria-label="Saved delivery window">{range?.length ? range.join(" – ") : "—"}</output></div>
      </div>
    </MpSpace>
  );
}
