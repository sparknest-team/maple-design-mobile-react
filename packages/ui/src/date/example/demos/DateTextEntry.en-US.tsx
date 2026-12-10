import { useState } from "react";

export default function DateTextEntry() {
  const [date, setDate] = useState("2025-01-15");
  const [range, setRange] = useState(["2025-01-15", "2025-01-20"]);
  const [panelOnly, setPanelOnly] = useState(false);

  return <section aria-label="Date text entry">
    <p>Enter a date as DD/MM/YYYY. Press Enter or move focus away to save. Invalid and out-of-range dates restore the saved value.</p>
    <label>
      <input type="checkbox" checked={panelOnly} onChange={event => setPanelOnly(event.currentTarget.checked)} />
      Select from the calendar only
    </label>
    <MpDate aria-label="Appointment date" editMode="direct" format="DD/MM/YYYY" valueFormat="YYYY-MM-DD"
      min="2025-01-10" max="2025-01-25" inputEditable={!panelOnly}
      value={date} onValueChange={next => { if (typeof next === "string") setDate(next); }} />
    <p>Saved appointment date{" "}
      <output aria-label="Saved appointment date">{date}</output>
    </p>
    <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
      <legend>Delivery date range</legend>
      <p>The start date is locked. The end date must be on or after the start.</p>
      <MpDateRange editMode="direct" placeholder={["Start date", "End date"]}
        format="DD/MM/YYYY" valueFormat="YYYY-MM-DD" disabled={[true, false]} inputEditable={!panelOnly}
        value={range} onValueChange={next => {
          if (Array.isArray(next) && next.every((part): part is string => typeof part === "string")) setRange(next);
        }} />
      <p>Saved delivery date range{" "}
        <output aria-label="Saved delivery date range">{range.join(" – ")}</output>
      </p>
    </fieldset>
  </section>;
}
