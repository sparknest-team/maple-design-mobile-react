import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function DatePickerOptions() {
  const [mode, setMode] = useState("week");
  const [committed, setCommitted] = useState("");
  const [viewport, setViewport] = useState("2026-12-31");
  const [scrollMonth, setScrollMonth] = useState("2027-01-01");
  const [acceptScroll, setAcceptScroll] = useState(true);
  const [readonly, setReadonly] = useState(false);
  const [abbreviation, setAbbreviation] = useState(true);
  function record(value: unknown) {
    setCommitted(Array.isArray(value) ? value.join(" – ") : String(value ?? ""));
  }
  return <MpLocaleProvider tag="section" locale="en-US" messages={{ "en-US": enUS }}>
    <label>Panel options
      <select value={mode} onChange={event => { setMode(event.target.value); setCommitted(""); }}>
        <option value="week">Week</option>
        <option value="scroll">Scrollable months</option>
        <option value="line">Controlled week calendar</option>
        <option value="month">Month</option>
        <option value="year">Year</option>
        <option value="quarter">Quarter</option>
        <option value="time">Include time</option>
        <option value="limits">Date limits</option>
        <option value="multiple">Multiple dates</option>
        <option value="compact">Narrow panel</option>
        <option value="shortcuts">Shortcuts and calendar viewport</option>
        <option value="current">Current date and confirmation</option>
        <option value="clock">Embedded time options</option>
        <option value="footer">Custom panel footer</option>
        <option value="monthLabels">Month abbreviations</option>
        <option value="wheels">Wheel panel</option>
        <option value="range">Select a range</option>
      </select>
    </label>
    {mode === "scroll" && <>
      <label><input type="checkbox" checked={acceptScroll} onChange={event => setAcceptScroll(event.target.checked)} /> Accept month changes</label>
      <MpDatePicker interactiveMode="scroll" pickerValue={scrollMonth} min="2026-01-01" max="2028-12-31"
        defaultValue="2027-01-03" onValueChange={record}
        onPickerValueChange={value => { if (acceptScroll && typeof value === "string") setScrollMonth(value); }} />
      <p>Displayed month · {scrollMonth.slice(0, 7)}</p>
    </>}
    {mode === "line" && <>
      <label><input type="checkbox" checked={readonly} onChange={event => setReadonly(event.target.checked)} /> Read only</label>
      <MpDatePicker interactiveMode="line" dayStartOfWeek={1} min="2026-12-27" max="2027-01-05"
        defaultValue="2026-12-31" readonly={readonly} pickerValue={viewport}
        onPickerValueChange={value => { if (typeof value === "string") setViewport(value); }} onValueChange={record} />
      <p>Current viewport · {viewport}</p>
    </>}
    {mode === "compact" && <div style={{ width: 320, maxWidth: "100%" }}><MpDatePicker showTime defaultValue="2026-12-04 09:00:00" onValueChange={record} /></div>}
    {mode === "shortcuts" && <MpDatePicker defaultPickerValue="2026-12-01" previewShortcut shortcuts={[{ label: "Delivery day", value: "2026-12-18" }]} onValueChange={record} />}
    {mode === "current" && <MpDatePicker showCurrent showNowButton disableConfirm={false} showTime defaultValue="2026-12-04 09:00:00" onValueChange={record} />}
    {mode === "clock" && <MpDatePicker showTime defaultValue="2026-12-04 09:00:00" timeFields={["hour", "minute"]} pickerProps={{ optionCount: 3, optionHeight: 32 }} onValueChange={record} />}
    {mode === "footer" && <MpDatePicker renderExtra={() => <p>Dates are shown in local time.</p>} onValueChange={record} />}
    {mode === "monthLabels" && <><label><input type="checkbox" checked={abbreviation} onChange={event => setAbbreviation(event.target.checked)} /> Abbreviate month names</label>
      <MpDatePicker type="month" defaultPickerValue="2026-01" abbreviation={abbreviation} onValueChange={record} /></>}
    {mode === "wheels" && <MpDatePicker presentation="picker" defaultValue="2026-12-04 09:00:00" showTime onValueChange={record} />}
    {mode === "range" && <MpDatePicker range defaultValue={["2026-12-04", "2026-12-12"]} onValueChange={record} />}

    {mode === "week" && <MpDatePicker type="week" defaultValue="2026-12-04"
      onValueChange={record} />}
    {mode === "month" && <MpDatePicker type="month" defaultValue="2026-01"
      onValueChange={record} />}
    {mode === "year" && <MpDatePicker type="year" defaultValue="2024"
      onValueChange={record} />}
    {mode === "quarter" && <MpDatePicker type="quarter" defaultValue="2026-01"
      onValueChange={record} />}
    {mode === "time" && <MpDatePicker showTime disableConfirm={false} defaultValue="2026-12-02 09:30:00"
      onValueChange={record} />}
    {mode === "limits" && <MpDatePicker min="2026-12-01" max="2026-12-31" disabledDate={date => date.getDate() % 2 === 0} defaultValue="2026-12-03"
      onValueChange={record} />}
    {mode === "multiple" && <MpDatePicker multiple defaultValue={["2026-12-03", "2026-12-11"]}
      onValueChange={record} />}
    <output>Committed value · {committed}</output>
  </MpLocaleProvider>;
}
