import { useState } from "react";

export default function DateRangePickerOptions() {
  const [mode, setMode] = useState("week");
  const [committed, setCommitted] = useState("");
  function record(value: unknown) {
    setCommitted(Array.isArray(value) ? value.join(" – ") : String(value ?? ""));
  }
  return <section>
    <label>Panel options
      <select value={mode} onChange={event => { setMode(event.target.value); setCommitted(""); }}>
        <option value="week">Week</option>
        <option value="month">Month</option>
        <option value="year">Year</option>
        <option value="quarter">Quarter</option>
        <option value="time">Include time</option>
        <option value="limits">Date limits</option>
        <option value="locked">Lock the start date</option>
        <option value="readonly">Read only</option>
        <option value="compact">Narrow panel</option>
        <option value="shortcuts">Shortcuts and calendar viewport</option>
        <option value="current">Current date and confirmation</option>
        <option value="clock">Embedded time options</option>
        <option value="footer">Custom panel footer</option>
        <option value="wheels">Wheel panel</option>
      </select>
    </label>
    {mode === "compact" && <div style={{ width: 320, maxWidth: "100%" }}><MpDateRangePicker showTime defaultValue={["2026-12-04 09:00:00", "2026-12-05 18:00:00"]} onValueChange={record} /></div>}
    {mode === "shortcuts" && <MpDateRangePicker defaultPickerValue="2026-12-01" previewShortcut shortcuts={[{ label: "Delivery day", value: ["2026-12-18", "2026-12-22"] }]} onValueChange={record} />}
    {mode === "current" && <MpDateRangePicker showCurrent showNowButton disableConfirm={false} showTime defaultValue={["2026-12-04 09:00:00", "2026-12-05 18:00:00"]} onValueChange={record} />}
    {mode === "clock" && <MpDateRangePicker showTime defaultValue={["2026-12-04 09:00:00", "2026-12-05 18:00:00"]} timeFields={["hour", "minute"]} pickerProps={{ optionCount: 3, optionHeight: 32 }} onValueChange={record} />}
    {mode === "footer" && <MpDateRangePicker renderExtra={() => <p>Dates are shown in local time.</p>} onValueChange={record} />}
    {mode === "wheels" && <MpDateRangePicker presentation="picker" defaultValue={["2026-12-04 09:00:00", "2026-12-05 18:00:00"]} showTime onValueChange={record} />}

    {mode === "week" && <MpDateRangePicker type="week" defaultValue={["2026-12-04", "2026-12-11"]}
      onValueChange={record} />}
    {mode === "month" && <MpDateRangePicker type="month" defaultValue={["2026-01", "2026-06"]}
      onValueChange={record} />}
    {mode === "year" && <MpDateRangePicker type="year" defaultValue={["2024", "2026"]}
      onValueChange={record} />}
    {mode === "quarter" && <MpDateRangePicker type="quarter" defaultValue={["2026-01", "2026-07"]}
      onValueChange={record} />}
    {mode === "time" && <MpDateRangePicker showTime disableConfirm={false} defaultValue={["2026-12-02 09:30:00", "2026-12-05 18:00:00"]}
      onValueChange={record} />}
    {mode === "limits" && <MpDateRangePicker min="2026-12-01" max="2026-12-31" disabledDate={date => date.getDate() % 2 === 0} defaultValue={["2026-12-03", "2026-12-11"]}
      onValueChange={record} />}

    {mode === "readonly" && <MpDateRangePicker readonly defaultValue={["2026-09-10", "2026-09-15"]}
      onValueChange={record} />}
    {mode === "locked" ? <EndpointLocks /> : <output>Committed value · {committed}</output>}
  </section>;
}

function EndpointLocks() {
  const [value, setValue] = useState(["2026-09-10", "2026-09-15"]);
  const [lockStart, setLockStart] = useState(true);
  const [lockEnd, setLockEnd] = useState(false);
  const [selections, setSelections] = useState(0);
  const [confirmations, setConfirmations] = useState(0);
  return <section>
    <MpCheckbox checked={lockStart} onValueChange={v => setLockStart(v === true)}>Lock start date</MpCheckbox>
    <MpCheckbox checked={lockEnd} onValueChange={v => setLockEnd(v === true)}>Lock end date</MpCheckbox>
    <MpButton variant="outline" onClick={() => setValue(["2026-09-18", "2026-09-22"])}>Replace dates externally</MpButton>
    <MpDateRangePicker value={value} rangeGrouping="endpoint" disabled={[lockStart, lockEnd]}
      shortcuts={[
        {label: "Extend the end date", value: [value[0], "2026-09-26"]},
        {label: "Move both dates", value: ["2026-09-11", "2026-09-26"]},
      ]}
      disableConfirm={false} onSelect={() => setSelections(n => n + 1)}
      onConfirm={() => setConfirmations(n => n + 1)} onValueChange={next => {
        if (Array.isArray(next) && next.every((part): part is string => typeof part === "string")) setValue(next);
      }} />
    <output>{value.join(" – ")}</output>
    <p role="status">Selections · {selections} / Confirmations · {confirmations}</p>
  </section>;
}
