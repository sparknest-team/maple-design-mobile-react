import { useState } from "react";

const presets = [
  {
    title: "New York repeated hour",
    zone: "America/New_York",
    start: Date.parse("2026-11-01T06:30:00.123Z"),
    end: Date.parse("2026-11-01T07:30:00.456Z"),
  },
  {
    title: "Lord Howe half-hour gap",
    zone: "Australia/Lord_Howe",
    start: Date.parse("2026-10-03T14:45:00.123Z"),
    end: Date.parse("2026-10-03T16:00:00Z"),
  },
];

export default function DateRangeTimeZones() {
  const [scenario, setScenario] = useState(0);
  const [zone, setZone] = useState(presets[0].zone);
  const [saved, setSaved] = useState([presets[0].start, presets[0].end]);
  const [draftEnd, setDraftEnd] = useState<number>();
  const preset = presets[scenario];

  return <section aria-label="Date ranges across daylight-saving changes">
    <p>
      <label>Daylight-saving example{" "}
        <select value={scenario} onChange={event => {
          const next = Number(event.currentTarget.value);
          setScenario(next);
          setZone(presets[next].zone);
          setSaved([presets[next].start, presets[next].end]);
          setDraftEnd(undefined);
        }}>
          {presets.map(({ title, zone }, index) => <option key={zone} value={index}>{title}</option>)}
        </select>
      </label>
    </p>
    <p>
      <label>Display time zone{" "}
        <select value={zone} onChange={event => setZone(event.currentTarget.value)}>
          {[preset.zone, "UTC", "Asia/Shanghai"].map(name => <option key={name}>{name}</option>)}
        </select>
      </label>
    </p>
    <p>{scenario === 0 ? "The locked start is the second 01:30 in New York. Choose November 2 for the end, optionally switch display zones, then confirm. The start keeps its original instant. The end changes date and keeps its original 456 milliseconds." : "In Lord Howe, the clock jumps from 01:59:59 to 02:30. The 02:00 option is unavailable, and you can choose 02:30 for the end."}</p>
    <MpDateRangePicker key={preset.zone} value={saved} valueFormat="timestamp" timeZone={zone}
      format="YYYY-MM-DD HH:mm:ss" showTime rangeGrouping="endpoint" disabled={[true, false]}
      showNowButton={false} disableConfirm={false}
      onSelect={next => {
        if (Array.isArray(next) && typeof next[1] === "number") setDraftEnd(next[1]);
      }}
      onValueChange={next => {
        if (Array.isArray(next) && next.length === 2 &&
          typeof next[0] === "number" && typeof next[1] === "number") {
          setSaved([next[0], next[1]]);
        }
      }} onConfirm={() => setDraftEnd(undefined)} />
    <p>Draft end in UTC{" "}<output aria-label="Draft end in UTC">{draftEnd === undefined ? "—" : new Date(draftEnd).toISOString()}</output></p>
    <p>Saved start in UTC{" "}<output aria-label="Saved start in UTC">{new Date(saved[0]).toISOString()}</output></p>
    <p>Saved end in UTC{" "}<output aria-label="Saved end in UTC">{new Date(saved[1]).toISOString()}</output></p>
  </section>;
}
