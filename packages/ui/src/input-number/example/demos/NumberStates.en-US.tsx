import { useState } from "react";

export default function NumberStates() {
  const [value, setValue] = useState<number | null | undefined>(3);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [danger, setDanger] = useState(false);

  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox
          checked={disabled}
          onValueChange={(next) => setDisabled(next === true)}
        >
          disabled
        </MpCheckbox>
        <MpCheckbox
          checked={readOnly}
          onValueChange={(next) => setReadOnly(next === true)}
        >
          readonly
        </MpCheckbox>
        <MpCheckbox
          checked={danger}
          onValueChange={(next) => setDanger(next === true)}
        >
          danger
        </MpCheckbox>
      </MpSpace>
      <MpInputNumber
        min={0}
        max={10}
        value={value}
        onValueChange={setValue}
        disabled={disabled}
        readOnly={readOnly}
        status={danger ? "danger" : undefined}
      />
    </MpSpace>
  );
}
