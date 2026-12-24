import { useState } from "react";
export default function TextareaInteractionStates() {
  const [value, setValue] = useState("This multiline text can be edited.");
  const [disabled, setDisabled] = useState(false),
    [readOnly, setReadOnly] = useState(false),
    [error, setError] = useState(false);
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
          checked={error}
          onValueChange={(next) => setError(next === true)}
        >
          danger
        </MpCheckbox>
      </MpSpace>
      <MpTextarea
        value={value}
        onValueChange={(next) => setValue(next ?? "")}
        disabled={disabled}
        readOnly={readOnly}
        status={error ? "danger" : undefined}
      />
    </MpSpace>
  );
}
