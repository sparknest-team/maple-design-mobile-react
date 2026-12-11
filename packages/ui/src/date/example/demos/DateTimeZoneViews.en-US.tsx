import { useState } from "react";

const presets = [
  { label: "New York spring gap", zone: "America/New_York", iso: "2026-03-08T06:30:00Z" },
  { label: "New York first 01:30", zone: "America/New_York", iso: "2026-11-01T05:30:00Z" },
  { label: "New York second 01:30", zone: "America/New_York", iso: "2026-11-01T06:30:00Z" },
  { label: "Lord Howe half-hour shift", zone: "Australia/Lord_Howe", iso: "2026-10-03T15:00:00Z" },
];
const zones = ["America/New_York", "Asia/Shanghai", "UTC", "Australia/Lord_Howe"];
const format = "YYYY-MM-DD HH:mm:ss";

const views = [
  { value: "page", label: "Month pages" },
  { value: "scroll", label: "Virtual months" },
  { value: "line", label: "Week line" },
] as const;
type CalendarView = (typeof views)[number]["value"];

export default function DateTimeZoneViews() {
  const [zone, setZone] = useState(presets[0].zone);
  const [instant, setInstant] = useState(() => Date.parse(presets[0].iso));
  const [civil, setCivil] = useState("2026-03-08 01:30:00");
  const [view, setView] = useState<CalendarView>("page");
  const displayTime = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    dateStyle: "short",
    timeStyle: "long",
    hourCycle: "h23",
  }).format(instant);

  return <section aria-label="Time zones and daylight saving">
    <p>
      <label>Time zone{" "}
        <select value={zone} onChange={event => setZone(event.currentTarget.value)}>
          {zones.map(name => <option key={name}>{name}</option>)}
        </select>
      </label>
    </p>
    <p>
      <label>Calendar view{" "}
        <select value={view} onChange={event => {
          const choice = views.find(item => item.value === event.currentTarget.value);
          if (choice) setView(choice.value);
        }}>
          {views.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
    </p>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {presets.map(({ label, zone, iso }) =>
        <MpButton key={iso} size="sm" onClick={() => {
          setZone(zone);
          setInstant(Date.parse(iso));
        }}>{label}</MpButton>
      )}
    </div>
    <p>A timestamp identifies an instant. Changing the time zone updates its display while preserving the saved UTC instant.</p>
    <MpDate aria-label="Zoned appointment" editMode="direct" inputEditable={false} showTime
      timeZone={zone} format={format} valueFormat="timestamp" interactiveMode={view}
      min="2000-01-01 00:00:00" max="2100-12-31 23:59:59"
      value={instant} onValueChange={next => { if (typeof next === "number") setInstant(next); }} />
    <p>
      <output aria-label="Saved UTC instant">{new Date(instant).toISOString()}</output>{" · "}
      <output aria-label="Local display time">{displayTime}</output>
    </p>
    <p>A text value represents local time. With New York selected, try entering 2026-03-08 02:30:00 and pressing Enter. The field restores the saved value because that time was skipped.</p>
    <MpDate aria-label="Local date and time" editMode="direct" showTime
      timeZone={zone} format={format} valueFormat={format} interactiveMode={view}
      value={civil} onValueChange={next => { if (typeof next === "string") setCivil(next); }} />
    <p><output aria-label="Saved local text">{civil}</output></p>
  </section>;
}
