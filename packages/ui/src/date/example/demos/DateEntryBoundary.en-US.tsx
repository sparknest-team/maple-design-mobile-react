import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateEntryBoundary() {
  const [limited, setLimited] = useState(true);
  const [fieldValue, setFieldValue] = useState<CalendarSelection>("2025-02-12");
  const [panelValue, setPanelValue] = useState<CalendarSelection>("2025-02-12");
  const [week, setWeek] = useState<0 | 1 | 6>(1);
  const [presentation, setPresentation] = useState<"picker" | "calendar">("calendar");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <p>Limit selectable dates to February 2025; removing limits does not change the existing selection.</p>
      <MpButton onClick={() => setLimited(prev => !prev)}>
        {limited ? "Remove limits" : "Apply limits"}
      </MpButton>
      <p>The root presentation / panelType selects the view. Nested datePickerProps only configures calendar appearance.</p>
      <MpSpace>
        <MpButton variant={presentation === "picker" ? "tonal" : "outline"} onClick={() => setPresentation("picker")}>
          Wheel
        </MpButton>
        <MpButton variant={presentation === "calendar" ? "tonal" : "outline"} onClick={() => setPresentation("calendar")}>
          Calendar
        </MpButton>
      </MpSpace>
      <p>Changing the first weekday updates both headers and date columns, without changing the selection.</p>
      <MpSpace wrap>
        <MpButton variant={week === 0 ? "tonal" : "outline"} onClick={() => setWeek(0)}>Sunday first</MpButton>
        <MpButton variant={week === 1 ? "tonal" : "outline"} onClick={() => setWeek(1)}>Monday first</MpButton>
        <MpButton variant={week === 6 ? "tonal" : "outline"} onClick={() => setWeek(6)}>Saturday first</MpButton>
      </MpSpace>
      <div>
        <p>Field: input and popup ownership; use datePickerProps for presentation.</p>
        <MpDate
          editMode="popup"
          aria-label="Appointment date"
          value={fieldValue}
          onValueChange={setFieldValue}
          min={limited ? "2025-02-01" : undefined}
          max={limited ? "2025-02-28" : undefined}
          panelType={presentation}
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
          presentation={presentation}
          dayStartOfWeek={week}
          disableConfirm={false}
        />
        <p>Committed: <output>{String(panelValue ?? "")}</output></p>
      </div>
    </div>
  );
}
