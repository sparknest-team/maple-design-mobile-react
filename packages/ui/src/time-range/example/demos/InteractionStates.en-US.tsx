import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function InteractionStates() {
  const [value, setValue] = useState<TimeRangeModelValue>(["09:30", "18:00"]);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [error, setError] = useState(false);

  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox checked={disabled} onChange={v => setDisabled(v === true)}>disabled</MpCheckbox>
        <MpCheckbox checked={readOnly} onChange={v => setReadOnly(v === true)}>readonly</MpCheckbox>
        <MpCheckbox checked={error} onChange={v => setError(v === true)}>danger</MpCheckbox>
      </MpSpace>
      <MpTimeRange value={value} onChange={setValue} format="HH:mm" disabled={disabled} readOnly={readOnly} status={error ? "danger" : undefined} />
    </MpSpace>
  );
}
