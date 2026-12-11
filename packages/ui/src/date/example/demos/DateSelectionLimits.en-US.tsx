import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateSelectionLimits() {
  const [limited, setLimited] = useState(true);
  const [firstDay, setFirstDay] = useState<0 | 1 | 6>(1);
  const [fieldValue, setFieldValue] = useState<CalendarSelection>("2025-02-12");
  const [panelValue, setPanelValue] = useState<CalendarSelection>("2025-02-12");
  const [view, setView] = useState<"calendar" | "picker">("calendar");
  const bounds = limited ? { min: "2025-02-01", max: "2025-02-28" } : {};

  return (
    <section>
      <label>
        <input type="checkbox" checked={limited} onChange={event => setLimited(event.target.checked)} /> Limit to February 2025
      </label>
      <label>
        First day of the week{" "}
        <select value={firstDay} onChange={event => setFirstDay(event.target.value === "6" ? 6 : event.target.value === "0" ? 0 : 1)}>
          <option value="0">Sunday</option>
          <option value="1">Monday</option>
          <option value="6">Saturday</option>
        </select>
      </label>
      <label>
        Panel view{" "}
        <select value={view} onChange={event => setView(event.target.value === "picker" ? "picker" : "calendar")}>
          <option value="calendar">Calendar</option>
          <option value="picker">Wheel</option>
        </select>
      </label>
      <p>The committed dates stay the same when you change the limits or the first day of the week.</p>
      <section aria-label="Appointment date field">
        <MpDate
          {...bounds}
          aria-label="Appointment date field"
          placeholder="Appointment date field"
          editMode="direct"
          value={fieldValue}
          onValueChange={setFieldValue}
          datePickerProps={{ dayStartOfWeek: firstDay }}
          panelType={view}
        />
        <p>Committed value <output>{JSON.stringify(fieldValue)}</output></p>
      </section>
      <section aria-label="Standalone date panel">
        <MpDatePicker
          {...bounds}
          value={panelValue}
          onValueChange={setPanelValue}
          dayStartOfWeek={firstDay}
          disableConfirm={false}
          presentation={view}
        />
        <p>Committed value <output>{JSON.stringify(panelValue)}</output></p>
      </section>
    </section>
  );
}
