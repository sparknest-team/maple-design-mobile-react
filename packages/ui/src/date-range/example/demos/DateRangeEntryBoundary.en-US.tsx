import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeEntryBoundary() {
  const [limited, setLimited] = useState(true);
  const [blockEnd20, setBlockEnd20] = useState(false);
  const [fieldValue, setFieldValue] = useState<CalendarSelection>(["2025-02-12", "2025-02-14"]);
  const [panelValue, setPanelValue] = useState<CalendarSelection>(["2025-02-12", "2025-02-14"]);
  const [week, setWeek] = useState<0 | 1 | 6>(1);

  const disabledEnd = (date: Date, side: "start" | "end") => side === "end" && blockEnd20 && date.getDate() === 20;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <p>Limit selectable dates to February 2025; removing limits does not change the existing selection.</p>
      <MpCheckbox editMode="direct" checked={limited} onValueChange={next => setLimited(next === true)}>
        Limit to February 2025
      </MpCheckbox>
      <p>Switch the first weekday: headers and date columns update together, without changing the selection.</p>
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
        <p>Range field: input, popup and confirmation ownership.</p>
        <MpDateRange
          aria-label="Range field"
          value={fieldValue}
          onValueChange={setFieldValue}
          editMode="direct"
          min={limited ? "2025-02-01" : undefined}
          max={limited ? "2025-02-28" : undefined}
          dayStartOfWeek={week}
        />
      </div>
      <div>
        <p>Range panel: the selected first weekday; confirm to commit.</p>
        <MpCheckbox editMode="direct" checked={blockEnd20} onValueChange={next => setBlockEnd20(next === true)}>
          Disable day 20 as the end (keep the committed value)
        </MpCheckbox>
        <MpDateRangePicker
          rangeGrouping="endpoint"
          value={panelValue}
          onValueChange={setPanelValue}
          min={limited ? "2025-02-01" : undefined}
          max={limited ? "2025-02-28" : undefined}
          dayStartOfWeek={week}
          disableConfirm={false}
          disabledDate={disabledEnd}
          renderActions={({ confirm, disabled }) => (
            <MpButton disabled={disabled} onClick={confirm}>Commit range</MpButton>
          )}
        />
        <p>Committed: <output>{Array.isArray(panelValue) ? panelValue.join(" ~ ") : ""}</output></p>
      </div>
    </div>
  );
}
