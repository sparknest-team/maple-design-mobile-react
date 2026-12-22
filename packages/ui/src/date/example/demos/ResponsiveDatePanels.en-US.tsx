import { useState } from "react";
import type { DateInteractiveMode } from "@maple-design/ui-react/date";

const types = ["date", "month", "year"] as const;
const modes = ["scroll", "page", "line", "picker"] as const;
const shortcuts = [{ label: "Workday this month", value: "2026-10-20 09:30:00" }];
const rangeShortcuts = [{ label: "Workdays this month", value: ["2026-10-20 09:30:00", "2026-10-22 18:00:00"] }];

export default function ResponsiveDatePanels() {
  const [selected, setSelected] = useState("2026-10-20 09:30:00");
  const [selectedRange, setSelectedRange] = useState(["2026-10-20 09:30:00", "2026-10-22 18:00:00"]);
  const [mode, setMode] = useState<DateInteractiveMode>("scroll");

  return (
    <div>
      <MpFormItem layout="vertical" size="sm" label="Interactive mode">
        <MpRadioGroup
          aria-label="Interactive mode"
          variant="enclosed"
          size="sm"
          options={[...modes]}
          value={mode}
          onValueChange={(next) => {
            if (next === "scroll" || next === "page" || next === "line" || next === "picker") setMode(next);
          }}
        />
      </MpFormItem>
      {types.map((type) => (
        <section key={type} aria-label={`Standalone ${type} picker`}>
          <h4>{type} · DatePicker / DateRangePicker</h4>
          <MpDatePicker type={type} disableConfirm={false} />
          <MpDateRangePicker type={type} disableConfirm={false} />
        </section>
      ))}
      <section aria-label="Standalone date and time picker">
        <h4>DatePicker · Time and shortcuts</h4>
        <MpDatePicker
          value={selected}
          showTime
          shortcuts={shortcuts}
          disableConfirm={false}
          interactiveMode={mode}
          onValueChange={(value) => {
            if (typeof value === "string") setSelected(value);
          }}
        />
      </section>
      <p role="status" aria-label="Committed date and time">{selected}</p>
      <section aria-label="Standalone date and time range picker">
        <h4>DateRangePicker · Time and shortcuts</h4>
        <MpDateRangePicker
          value={selectedRange}
          showTime
          shortcuts={rangeShortcuts}
          disableConfirm={false}
          interactiveMode={mode}
          onValueChange={(value) => {
            if (Array.isArray(value) && value.every((part): part is string => typeof part === "string")) {
              setSelectedRange(value);
            }
          }}
        />
      </section>
      <p role="status" aria-label="Committed date and time range">{JSON.stringify(selectedRange)}</p>
    </div>
  );
}
