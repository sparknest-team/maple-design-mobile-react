import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function InteractionStates() {
  const [value, setValue] = useState<TimeModelValue>("09:30");
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [error, setError] = useState(false);

  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox checked={disabled} onValueChange={v => setDisabled(v === true)}>Disabled</MpCheckbox>
        <MpCheckbox checked={readOnly} onValueChange={v => setReadOnly(v === true)}>Read-only</MpCheckbox>
        <MpCheckbox checked={error} onValueChange={v => setError(v === true)}>Error</MpCheckbox>
      </MpSpace>
      <MpTime editMode="direct" value={value} onValueChange={setValue} format="HH:mm" disabled={disabled} readOnly={readOnly} status={error ? "danger" : undefined} />
    </MpSpace>
  );
}
