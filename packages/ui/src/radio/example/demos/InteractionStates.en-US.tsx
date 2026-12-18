import { useState } from "react";

export default function InteractionStates() {
  const [value, setValue] = useState<string | number | boolean | null>("design");
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [error, setError] = useState(false);

  return <MpSpace direction="column" size={16}>
    <MpSpace wrap>
      <MpCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>disabled</MpCheckbox>
      <MpCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>readonly</MpCheckbox>
      <MpCheckbox checked={error} onValueChange={next => setError(next === true)}>error</MpCheckbox>
    </MpSpace>
    <MpRadio modelValue={value} value="design" onValueChange={setValue}
      disabled={disabled} readOnly={readOnly} status={error ? "danger" : undefined}>Design</MpRadio>
  </MpSpace>;
}
