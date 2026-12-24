import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateEntryBoundary() {
  const [limited, setLimited] = useState(true);
  const [fieldValue, setFieldValue] = useState<CalendarSelection>("2025-02-12");
  const [panelValue, setPanelValue] = useState<CalendarSelection>("2025-02-12");
  const [week, setWeek] = useState<0 | 1 | 6>(1);
  const [mode, setMode] = useState<"picker" | "scroll" | "page">("scroll");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <p>Limit selectable dates to February 2025; removing limits does not change the existing selection.</p>
      <MpButton onClick={() => setLimited(prev => !prev)}>
        {limited ? "Remove limits" : "Apply limits"}
      </MpButton>
      <p>The root interactiveMode selects the view. Nested datePickerProps only configures calendar appearance.</p>
      <MpRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="Interactive mode"
        value={mode}
        options={[
          { label: "Wheel", value: "picker" },
          { label: "Scroll calendar", value: "scroll" },
          { label: "Paged calendar", value: "page" },
        ]}
        onValueChange={next => {
          if (next === "picker" || next === "scroll" || next === "page") setMode(next);
        }}
      />
      <p>Changing the first weekday updates both headers and date columns, without changing the selection.</p>
      <MpRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="First day of week"
        value={week}
        options={[
          { label: "Sunday first", value: 0 },
          { label: "Monday first", value: 1 },
          { label: "Saturday first", value: 6 },
        ]}
        onValueChange={next => {
          if (next === 0 || next === 1 || next === 6) setWeek(next);
        }}
      />
      <div>
        <p>Field: input and popup ownership; use datePickerProps for presentation.</p>
        <MpDate
          editMode="popup"
          aria-label="Select date"
          value={fieldValue}
          onValueChange={setFieldValue}
          min={limited ? "2025-02-01" : undefined}
          max={limited ? "2025-02-28" : undefined}
          interactiveMode={mode}
          datePickerProps={{ dayStartOfWeek: week }}
          placeholder="Select date"
        />
      </div>
      <div>
        <p>Panel: embedded directly, without open or popupContainer.</p>
        <MpDatePicker
          value={panelValue}
          onValueChange={setPanelValue}
          min={limited ? "2025-02-01" : undefined}
          max={limited ? "2025-02-28" : undefined}
          interactiveMode={mode}
          dayStartOfWeek={week}
          disableConfirm={false}
        />
        <p>Committed: {String(panelValue ?? "")}</p>
      </div>
    </div>
  );
}
