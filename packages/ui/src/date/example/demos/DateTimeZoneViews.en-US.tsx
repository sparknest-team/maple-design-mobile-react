import { useState } from "react";
import type { DateInteractiveMode } from "@maple-design/ui-react/date";

const presets = [
  ["NY spring gap", "America/New_York", "2026-03-08T06:30:00Z"],
  ["NY first 01:30", "America/New_York", "2026-11-01T05:30:00Z"],
  ["NY second 01:30", "America/New_York", "2026-11-01T06:30:00Z"],
  ["Half-hour DST", "Australia/Lord_Howe", "2026-10-03T15:00:00Z"],
] as const;

export default function DateTimeZoneViews() {
  const [zone, setZone] = useState<string>(presets[0][1]);
  const [mode, setMode] = useState<DateInteractiveMode>("scroll");
  const [instant, setInstant] = useState<number | undefined>(() => Date.parse(presets[0][2]));
  const [civil, setCivil] = useState("2026-03-08 01:30:00");

  const description = instant == null
    ? "Empty"
    : `${new globalThis.Date(instant).toISOString()} · ${new Intl.DateTimeFormat("en-US", {
        timeZone: zone,
        dateStyle: "short",
        timeStyle: "long",
      }).format(new globalThis.Date(instant))}`;

  return (
    <MpSpace direction="column" align="stretch" size="lg" style={{ width: "100%" }}>
      <MpFormItem layout="vertical" size="sm" label="Demo time zone">
        <MpRadioGroup
          aria-label="Demo time zone"
          options={["Asia/Shanghai", "America/New_York", "UTC", "Australia/Lord_Howe"]}
          variant="enclosed"
          size="sm"
          value={zone}
          onValueChange={(next) => {
            if (typeof next === "string") setZone(next);
          }}
        />
      </MpFormItem>
      <MpFormItem layout="vertical" size="sm" label="Demo calendar mode">
        <MpRadioGroup
          aria-label="Demo calendar mode"
          options={[
            { label: "Page", value: "page" },
            { label: "Virtual months", value: "scroll" },
            { label: "Week line", value: "line" },
          ]}
          variant="enclosed"
          size="sm"
          value={mode}
          onValueChange={(next) => {
            if (next === "page" || next === "scroll" || next === "line") setMode(next);
          }}
        />
      </MpFormItem>
      <MpSpace wrap>
        {presets.map((item) => (
          <MpButton
            key={item[2]}
            onClick={() => {
              setZone(item[1]);
              setInstant(Date.parse(item[2]));
            }}
          >
            {item[0]}
          </MpButton>
        ))}
      </MpSpace>
      <output data-result="mode" style={{ overflowWrap: "anywhere" }}>
        Current mode: {mode} · {zone}
      </output>
      <p style={{ margin: 0, lineHeight: 1.6 }}>
        Timestamp: switching zones changes its display. Confirm saves; cancel preserves the value.
      </p>
      <MpDate
        aria-label="Zoned appointment"
        value={instant}
        onValueChange={(next) => setInstant(typeof next === "number" ? next : undefined)}
        valueFormat="timestamp"
        showTime
        timeZone={zone}
        interactiveMode={mode}
        inputEditable={false}
        editMode="direct"
        min="2000-01-01 00:00:00"
        max="2100-12-31 23:59:59"
      />
      <output data-result="instant" style={{ overflowWrap: "anywhere" }}>{description}</output>
      <p style={{ margin: 0, lineHeight: 1.6 }}>
        Civil string: New York 2026-03-08 02:30:00 does not exist and must be rejected. A repeated civil time chooses
        the first occurrence.
      </p>
      <MpDate
        aria-label="Civil time string"
        value={civil}
        onValueChange={(next) => setCivil(typeof next === "string" ? next : "")}
        showTime
        timeZone={zone}
        interactiveMode={mode}
        editMode="direct"
      />
      <output data-result="civil" style={{ overflowWrap: "anywhere" }}>{civil}</output>
    </MpSpace>
  );
}
