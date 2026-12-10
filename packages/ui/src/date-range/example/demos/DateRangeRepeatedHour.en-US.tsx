import { useState } from "react";

const original = [Date.parse("2026-11-01T06:45:00.123Z"), Date.parse("2026-11-01T07:30:00.456Z")];

export default function DateRangeRepeatedHour() {
  const [saved, setSaved] = useState(original);
  const [draft, setDraft] = useState<number>();

  return (
    <section>
      <p>Select November 1 again to see the unchanged start in the draft. Then choose 01:30 and confirm to save 06:30 UTC.</p>
      <MpDateRangePicker value={saved} valueFormat="timestamp" timeZone="America/New_York"
        showTime rangeGrouping="endpoint" disabled={[false, true]} min={Date.parse("2026-11-01T06:10:00Z")}
        showNowButton={false} disableConfirm={false}
        onSelect={value => { if (Array.isArray(value) && typeof value[0] === "number") setDraft(value[0]); }}
        onValueChange={value => {
          if (Array.isArray(value) && typeof value[0] === "number" && typeof value[1] === "number") {
            setSaved([value[0], value[1]]);
          }
        }}
        onConfirm={() => setDraft(undefined)} />
      <p>Draft start in UTC <output aria-label="Draft start in UTC">{draft === undefined ? "—" : new Date(draft).toISOString()}</output></p>
      <p>Saved start in UTC <output aria-label="Saved start in UTC">{new Date(saved[0]).toISOString()}</output></p>
    </section>
  );
}
