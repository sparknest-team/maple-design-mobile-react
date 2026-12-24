import { useState } from "react";

export default function InteractionStates() {
  const [value, setValue] = useState<string | number | boolean | null>("design");
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [danger, setDanger] = useState(false);

  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox checked={disabled} onValueChange={(next) => setDisabled(next === true)}>
          disabled
        </MpCheckbox>
        <MpCheckbox checked={readOnly} onValueChange={(next) => setReadOnly(next === true)}>
          readonly
        </MpCheckbox>
        <MpCheckbox checked={danger} onValueChange={(next) => setDanger(next === true)}>
          danger
        </MpCheckbox>
      </MpSpace>
      <MpRadio
        modelValue={value}
        value="design"
        onValueChange={setValue}
        disabled={disabled}
        readOnly={readOnly}
        status={danger ? "danger" : undefined}
      >
        Design
      </MpRadio>
    </MpSpace>
  );
}
