import { useState } from "react";

const disabledHours = () => [0, 1, 2, 3, 4, 5, 6, 7];

export default function TimePanelDemo() {
  const [value, setValue] = useState("09:30");
  const [immediate, setImmediate] = useState(false);
  const [hideDisabled, setHideDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [confirmations, setConfirmations] = useState(0);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpCheckbox checked={immediate} onValueChange={v => setImmediate(v === true)}>Commit without confirmation</MpCheckbox>
      <MpCheckbox checked={hideDisabled} onValueChange={v => setHideDisabled(v === true)}>Hide disabled hours (00–07)</MpCheckbox>
      <MpCheckbox checked={readOnly} onValueChange={v => setReadOnly(v === true)}>Read-only (including confirmation)</MpCheckbox>
      <MpButton variant="outline" onClick={() => setValue("13:45")}>Replace externally with 13:45</MpButton>
      <MpTimePicker
        value={value}
        format="HH:mm"
        onValueChange={setValue}
        disabledHours={disabledHours}
        hideDisabledOptions={hideDisabled}
        readOnly={readOnly}
        disableConfirm={immediate}
        onConfirm={() => setConfirmations(count => count + 1)}
        renderExtra={() => <p style={{ margin: 0 }}>Changing presentation keeps the draft; extra content uses the same slot.</p>}
      />
      <span>Valid confirmations: {confirmations}</span>
      <span>Committed value: {value}</span>
      <p style={{ margin: 0 }}>With confirmation enabled, selection only changes the draft. The value above changes after confirmation.</p>
    </MpSpace>
  );
}
