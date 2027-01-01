import { useState } from "react";

export default function InteractionStates() {
  const [value, setValue] = useState<string | number | boolean | null>("design");
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [danger, setDanger] = useState(false);

  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox checked={disabled} onChange={(next) => setDisabled(next === true)}>
          disabled
        </MpCheckbox>
        <MpCheckbox checked={readOnly} onChange={(next) => setReadOnly(next === true)}>
          readonly
        </MpCheckbox>
        <MpCheckbox checked={danger} onChange={(next) => setDanger(next === true)}>
          danger
        </MpCheckbox>
      </MpSpace>
      <MpRadio
        checked={value}
        value="design"
        onChange={setValue}
        disabled={disabled}
        readOnly={readOnly}
        status={danger ? "danger" : undefined}
      >
        Design
      </MpRadio>
    </MpSpace>
  );
}
