import { useState } from "react";
export default function RateStateLab() {
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [value, setValue] = useState<number | null>(3);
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
      </MpSpace>
      <MpRate
        value={value}
        onValueChange={setValue}
        disabled={disabled}
        readOnly={readOnly}
      />
    </MpSpace>
  );
}
