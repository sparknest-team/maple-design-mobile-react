import { useState } from "react";

const disabledHours = () => [0, 1, 2, 3, 4, 5, 6, 7];

export default function TimeRangePanelDemo() {
  const [value, setValue] = useState(["09:30", "18:00"]);
  const [immediate, setImmediate] = useState(false);
  const [hideDisabled, setHideDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [confirmations, setConfirmations] = useState(0);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpCheckbox checked={immediate} onValueChange={v => setImmediate(v === true)}>Commit immediately without confirm</MpCheckbox>
      <MpCheckbox checked={hideDisabled} onValueChange={v => setHideDisabled(v === true)}>Hide disabled hours (00–07)</MpCheckbox>
      <MpCheckbox checked={readOnly} onValueChange={v => setReadOnly(v === true)}>Readonly (draft cannot commit)</MpCheckbox>
      <MpButton variant="outline" onClick={() => setValue(["11:00", "20:00"])}>Replace model externally</MpButton>
      <MpTimeRangePicker
        value={value}
        format="HH:mm"
        onValueChange={setValue}
        disableConfirm={immediate}
        readOnly={readOnly}
        hideDisabledOptions={hideDisabled}
        disabledHours={disabledHours}
        onConfirm={() => setConfirmations(count => count + 1)}
        renderExtra={() => <p style={{ margin: 0 }}>Both wheels share one draft and commit together on confirm.</p>}
      />
      <span>Confirmed commits: {confirmations}</span>
      <span>Committed value: {JSON.stringify(value)}</span>
      <p style={{ margin: 0 }}>By default, selection only edits the draft until Confirm updates the committed value above.</p>
    </MpSpace>
  );
}
