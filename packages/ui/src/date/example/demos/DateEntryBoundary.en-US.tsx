import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateEntryBoundary() {
  const [limited, setLimited] = useState(true);
  const [fieldValue, setFieldValue] = useState<CalendarSelection>("2025-02-12");
  const [panelValue, setPanelValue] = useState<CalendarSelection>("2025-02-12");
  const [week, setWeek] = useState<0 | 1 | 6>(1);
  const [interactiveMode, setInteractiveMode] = useState<"scroll" | "page" | "line" | "picker">("scroll");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <p>Limit selectable dates to February 2025; removing limits does not change the existing selection.</p>
      <MpCheckbox editMode="direct" checked={limited} onValueChange={next => setLimited(next === true)}>
        Limit to February 2025
      </MpCheckbox>
      <p>The root interactiveMode selects the view. Nested datePickerProps only configures calendar appearance.</p>
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="Interactive mode"
        value={interactiveMode}
        options={[
          { label: "Scroll", value: "scroll" },
          { label: "Page", value: "page" },
          { label: "Week line", value: "line" },
          { label: "Wheel", value: "picker" },
        ]}
        onValueChange={next => {
          if (next === "scroll" || next === "page" || next === "line" || next === "picker") setInteractiveMode(next);
        }}
      />
      <p>Changing the first weekday updates both headers and date columns, without changing the selection.</p>
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="First weekday"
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
        <p>Field: input and popup ownership; use datePickerProps for panel appearance.</p>
        <MpDate
          editMode="popup"
          aria-label="Appointment date"
          value={fieldValue}
          onValueChange={setFieldValue}
          min={limited ? "2025-02-01" : undefined}
          max={limited ? "2025-02-28" : undefined}
          interactiveMode={interactiveMode}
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
          interactiveMode={interactiveMode}
          dayStartOfWeek={week}
          disableConfirm={false}
        />
        <p>Committed: <output>{String(panelValue ?? "")}</output></p>
      </div>
    </div>
  );
}
