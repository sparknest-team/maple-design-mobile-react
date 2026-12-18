import { useState } from "react";

export default function InteractionStates() {
  const [checked, setChecked] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [error, setError] = useState(false);

  return <MpSpace direction="column" size={16}>
    <MpSpace wrap>
      <MpCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>disabled</MpCheckbox>
      <MpCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>readonly</MpCheckbox>
      <MpCheckbox checked={error} onValueChange={next => setError(next === true)}>error</MpCheckbox>
    </MpSpace>
    <MpCheckbox checked={checked} onValueChange={next => setChecked(next === true)}
      disabled={disabled} readOnly={readOnly} status={error ? "danger" : undefined}>Accept terms</MpCheckbox>
  </MpSpace>;
}
