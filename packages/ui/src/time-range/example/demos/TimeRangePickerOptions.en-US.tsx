import { useState } from "react";

const options = [
  { label: "Hours and minutes", value: "minutes" },
  { label: "With seconds", value: "seconds" },
  { label: "Independent steps", value: "step" },
  { label: "Read-only", value: "readonly" },
  { label: "Commit on select", value: "immediate" },
  { label: "Bounds and disabled options", value: "limits" },
  { label: "12-hour clock", value: "meridiem" },
  { label: "Overnight end", value: "overnight" },
  { label: "Custom actions", value: "actions" },
  { label: "Draft and confirmation", value: "confirmation" },
];

const disabledHours = () => [0, 1, 2, 3, 4, 5, 6, 7];

function Confirmation() {
  const [time, setTime] = useState(["09:30", "18:00"]);
  const [immediate, setImmediate] = useState(false);
  const [hideDisabled, setHideDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [confirmations, setConfirmations] = useState(0);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpCheckbox checked={immediate} onValueChange={v => setImmediate(v === true)}>Commit on select</MpCheckbox>
      <MpCheckbox checked={hideDisabled} onValueChange={v => setHideDisabled(v === true)}>Hide disabled hours (00–07)</MpCheckbox>
      <MpCheckbox checked={readOnly} onValueChange={v => setReadOnly(v === true)}>Read-only</MpCheckbox>
      <MpButton variant="outline" onClick={() => setTime(["11:00", "20:00"])}>External update to 11:00 – 20:00</MpButton>
      <MpTimeRangePicker
        value={time}
        format="HH:mm"
        onValueChange={setTime}
        disabledHours={disabledHours}
        hideDisabledOptions={hideDisabled}
        readOnly={readOnly}
        disableConfirm={immediate}
        onConfirm={() => setConfirmations(count => count + 1)}
        renderExtra={() => (immediate ? null : <p style={{ margin: 0 }}>Choose times, then press Confirm to save.</p>)}
      />
      <output>Committed · {time.join(" – ")}</output>
      <output>Confirmations · {confirmations}</output>
    </MpSpace>
  );
}

export default function TimeRangePickerOptions() {
  const [mode, setMode] = useState("minutes");
  const [committed, setCommitted] = useState("");
  function record(value: unknown) {
    setCommitted(Array.isArray(value) ? value.join(" – ") : String(value ?? ""));
  }

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpFormItem layout="vertical" size="sm" label="Panel options">
        <MpSelect
          value={mode}
          clearable={false}
          options={options}
          aria-label="Panel options"
          onValueChange={next => {
            setMode(String(next ?? "minutes"));
            setCommitted("");
          }}
        />
      </MpFormItem>
      {mode === "minutes" && <MpTimeRangePicker format="HH:mm" defaultValue={["09:00", "18:00"]} onValueChange={record} />}
      {mode === "seconds" && <MpTimeRangePicker format="HH:mm:ss" defaultValue={["09:10:20", "18:30:40"]} onValueChange={record} />}
      {mode === "step" && <MpTimeRangePicker step={{ hour: 2, minute: 5, second: 10 }} defaultValue={["10:00:00", "18:00:00"]} onValueChange={record} />}
      {mode === "readonly" && <MpTimeRangePicker readOnly format="HH:mm" defaultValue={["07:10", "18:00"]} onValueChange={record} />}
      {mode === "immediate" && <MpTimeRangePicker disableConfirm defaultValue={["09:00:00", "18:00:00"]} onValueChange={record} />}
      {mode === "limits" && (
        <MpTimeRangePicker
          format="HH:mm:ss"
          min="10:30:38"
          max="18:40:22"
          defaultValue={["10:30:40", "18:40:22"]}
          disabledHours={() => Array.from({ length: 12 }, (_, index) => index * 2 + 1)}
          disabledMinutes={hour => (hour === 10 ? [0, 15, 45] : [])}
          disabledSeconds={(hour, minute) => (hour === 10 && minute === 30 ? [41, 43, 45] : [])}
          onValueChange={record}
        />
      )}
      {mode === "meridiem" && <MpTimeRangePicker use12Hours format="hh:mm:ss A" defaultValue={["09:00:00 AM", "06:00:00 PM"]} onValueChange={record} />}
      {mode === "overnight" && <MpTimeRangePicker showNextDay defaultValue={["22:00:00", "06:00:00"]} onValueChange={record} />}
      {mode === "actions" && (
        <MpTimeRangePicker
          format="HH:mm"
          defaultValue={["17:36", "19:00"]}
          renderActions={({ confirm, canConfirm, selectNow, nowDisabled }) => (
            <>
              <MpButton variant="text" disabled={nowDisabled} onClick={selectNow}>Now</MpButton>
              <MpButton status="primary" variant="text" disabled={!canConfirm} onClick={confirm}>Confirm</MpButton>
            </>
          )}
          onValueChange={record}
        />
      )}
      {mode === "confirmation" ? <Confirmation /> : <output>Committed · {committed}</output>}
    </MpSpace>
  );
}
