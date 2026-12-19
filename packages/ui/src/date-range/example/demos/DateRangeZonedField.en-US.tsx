import { useState } from "react";
import type { DateCalendarInteractiveMode } from "@maple-design/ui-react/date";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

const presets = [
  ["Cross-month range", "America/New_York", "2026-10-31T14:30:00Z", "2026-11-02T15:00:00Z"],
  ["Spring gap", "America/New_York", "2026-03-08T06:30:00Z", "2026-03-08T07:30:00Z"],
  ["Second 01:30", "America/New_York", "2026-11-01T06:30:00Z", "2026-11-01T07:30:00Z"],
  ["Half-hour DST", "Australia/Lord_Howe", "2026-10-03T15:00:00Z", "2026-10-03T16:00:00Z"],
] as const;

export default function DateRangeZonedField() {
  const [zone, setZone] = useState<string>(presets[0][1]);
  const [mode, setMode] = useState<DateCalendarInteractiveMode>("page");
  const [lock, setLock] = useState<"none" | "start" | "end" | "both">("none");
  const [range, setRange] = useState<CalendarSelection>(() => [Date.parse(presets[0][2]), Date.parse(presets[0][3])]);
  const [days, setDays] = useState<CalendarSelection>(["2026-10-01", "2026-10-03"]);

  const locked = [lock === "start" || lock === "both", lock === "end" || lock === "both"];
  const description = Array.isArray(range)
    ? range
        .map(value => {
          if (typeof value !== "number") return String(value ?? "");
          const date = new Date(value);
          return `${date.toISOString()} · ${new Intl.DateTimeFormat("en-US", {
            timeZone: zone,
            dateStyle: "short",
            timeStyle: "long",
          }).format(date)}`;
        })
        .join(" → ")
    : "";

  return (
    <MpSpace direction="column" align="stretch" size="lg" style={{ width: "100%" }}>
      <p style={{ margin: 0, lineHeight: 1.6 }}>Existing date range: check the complete month and confirm action. The panel must not be limited to half the viewport.</p>
      <MpDateRange
        value={days}
        onValueChange={setDays}
        aria-label="Plain date range"
        interactiveMode={mode}
        timeZone={zone}
        disabled={locked}
        inputEditable={false}
        editMode="direct"
      />
      <output style={{ overflowWrap: "anywhere" }}>{JSON.stringify(days)}</output>
      <MpFormItem layout="vertical" size="sm" label="Range time zone">
        <MpRadioGroup
          aria-label="Range time zone"
          variant="enclosed"
          size="sm"
          options={["Asia/Shanghai", "America/New_York", "UTC", "Australia/Lord_Howe"]}
          value={zone}
          onValueChange={next => {
            if (typeof next === "string") setZone(next);
          }}
        />
      </MpFormItem>
      <MpFormItem layout="vertical" size="sm" label="Range calendar mode">
        <MpRadioGroup
          aria-label="Range calendar mode"
          variant="enclosed"
          size="sm"
          options={[
            { label: "Page", value: "page" },
            { label: "Virtual months", value: "scroll" },
            { label: "Week line", value: "line" },
          ]}
          value={mode}
          onValueChange={next => {
            if (next === "page" || next === "scroll" || next === "line") setMode(next);
          }}
        />
      </MpFormItem>
      <MpFormItem layout="vertical" size="sm" label="Range locks">
        <MpRadioGroup
          aria-label="Range locks"
          variant="enclosed"
          size="sm"
          options={[
            { label: "Both editable", value: "none" },
            { label: "Lock start", value: "start" },
            { label: "Lock end", value: "end" },
            { label: "Lock both", value: "both" },
          ]}
          value={lock}
          onValueChange={next => {
            if (next === "none" || next === "start" || next === "end" || next === "both") setLock(next);
          }}
        />
      </MpFormItem>
      <output>Current mode: {mode} · {zone} · {lock}</output>
      <p style={{ margin: 0, lineHeight: 1.6 }}>Mode, zone and locks apply to both range fields. Click a date field to open its calendar.</p>
      <MpSpace wrap>
        {presets.map(([label, presetZone, startIso, endIso]) => (
          <MpButton
            key={startIso}
            size="sm"
            onClick={() => {
              setZone(presetZone);
              setRange([Date.parse(startIso), Date.parse(endIso)]);
            }}
          >
            {label}
          </MpButton>
        ))}
      </MpSpace>
      <p style={{ margin: 0, lineHeight: 1.6 }}>
        Keep the start/end summaries above the current endpoint summary. Each opening selects the start and returns to its date, or edits the end if the start is locked. Locked endpoints cannot change; confirm saves and cancel preserves committed values.
      </p>
      <MpSpace wrap>
        <MpButton size="sm" onClick={() => setDays(["2026-08-01", "2026-08-03"])}>Six-week month</MpButton>
        <MpButton size="sm" onClick={() => setDays(["2026-10-01", "2026-10-03"])}>Screenshot month</MpButton>
      </MpSpace>
      <MpDateRange
        value={range}
        onValueChange={setRange}
        aria-label="Zoned trip"
        valueFormat="timestamp"
        showTime
        timeZone={zone}
        interactiveMode={mode}
        disabled={locked}
        inputEditable={false}
        editMode="direct"
        min="2000-01-01 00:00:00"
        max="2100-12-31 23:59:59"
      />
      <output style={{ overflowWrap: "anywhere" }}>{description}</output>
    </MpSpace>
  );
}
