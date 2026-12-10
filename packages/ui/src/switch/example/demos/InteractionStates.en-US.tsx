import { useState } from "react";

export default function InteractionStates() {
  const [value, setValue] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  return <MpSpace direction="column" size={16}>
    <MpSpace wrap>
      <MpCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>disabled</MpCheckbox>
      <MpCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>readonly</MpCheckbox>
    </MpSpace>
    <MpSwitch aria-label="Interaction state" value={value} onValueChange={next => setValue(next === true)} disabled={disabled} readOnly={readOnly} />
  </MpSpace>;
}
