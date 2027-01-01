import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function SelectionEvents() {
  const [value, setValue] = useState<TimeRangeModelValue>(["09:00", "18:00"]);
  const [readOnly, setReadOnly] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [immediate, setImmediate] = useState(false);
  const [events, setEvents] = useState<{ id: number; detail: string }[]>([]);

  function record(event: string, next?: TimeRangeModelValue | boolean, dates?: Date | (Date | undefined)[]) {
    const times = Array.isArray(dates)
      ? dates.map(date => date?.toLocaleTimeString("en-US"))
      : dates?.toLocaleTimeString("en-US");
    const detail = JSON.stringify({ event, value: next ?? null, time: times ?? null });
    setEvents(previous => [{ id: (previous[0]?.id ?? 0) + 1, detail }, ...previous].slice(0, 5));
  }

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpCheckbox checked={readOnly} onChange={v => setReadOnly(v === true)}>Read-only: focus allowed, edits blocked</MpCheckbox>
      <MpCheckbox checked={disabled} onChange={v => setDisabled(v === true)}>Disabled: focus released, edits blocked</MpCheckbox>
      <MpCheckbox checked={immediate} onChange={v => setImmediate(v === true)}>Commit immediately on selection</MpCheckbox>
      <p style={{ margin: 0 }}>Select records drafts. Change records commits. Cancel leaves the model unchanged. Clear returns undefined.</p>
      <MpTimeRange
        value={value}
        editMode="direct"
        format="HH:mm"
        clearable
        readOnly={readOnly}
        disabled={disabled}
        disableConfirm={immediate}
        onSelect={(next, dates) => record("select", next, dates)}
        onChange={(next, dates) => {
          setValue(next);
          record("change", next, dates);
        }}
        onClear={() => record("clear")}
        onClick={() => record("click")}
        onOpenChange={open => record("open-change", open)}
        onFocus={() => record("focus")}
        onBlur={() => record("blur")}
      />
      <span>Model: {value === undefined ? "undefined" : JSON.stringify(value)}</span>
      <MpButton variant="outline" onClick={() => setValue(["15:30", "18:00"])}>Replace model externally</MpButton>
      <small>External replacement updates the display without emitting select or change.</small>
      {events.map(event => (
        <div key={event.id} style={{ overflowWrap: "anywhere" }}>{event.detail}</div>
      ))}
    </MpSpace>
  );
}
