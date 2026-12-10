import { useState } from "react";

const original = [Date.parse("2026-11-01T06:45:00.123Z"), Date.parse("2026-11-01T07:30:00.456Z")];

export default function DateRangeRepeatedHour() {
  const [saved, setSaved] = useState(original);
  const [draft, setDraft] = useState<number>();

  return (
    <section>
      <p>再次选择 11 月 1 日，查看草稿是否保留原开始时刻。再选择 01:30 并确认，将开始时间保存为 06:30 UTC。</p>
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
      <p>草稿开始时间（UTC） <output aria-label="草稿开始时间（UTC）">{draft === undefined ? "—" : new Date(draft).toISOString()}</output></p>
      <p>已保存开始时间（UTC） <output aria-label="已保存开始时间（UTC）">{new Date(saved[0]).toISOString()}</output></p>
    </section>
  );
}
