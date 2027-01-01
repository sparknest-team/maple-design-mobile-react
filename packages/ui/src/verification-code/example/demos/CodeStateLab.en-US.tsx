import { useState } from "react";

export default function CodeStateLab() {
  const [value, setValue] = useState<string | null>("123456");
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
      <MpVerificationCode
        aria-label="Verification code"
        value={value}
        onChange={setValue}
        length={6}
        disabled={disabled}
        readOnly={readOnly}
        status={danger ? "danger" : undefined}
      />
    </MpSpace>
  );
}
