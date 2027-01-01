import { useState } from "react";
export default function TextareaInteractionStates() {
  const [value, setValue] = useState("这是一段可以编辑的多行内容。");
  const [disabled, setDisabled] = useState(false),
    [readOnly, setReadOnly] = useState(false),
    [error, setError] = useState(false);
  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox
          checked={disabled}
          onChange={(next) => setDisabled(next === true)}
        >
          disabled
        </MpCheckbox>
        <MpCheckbox
          checked={readOnly}
          onChange={(next) => setReadOnly(next === true)}
        >
          readonly
        </MpCheckbox>
        <MpCheckbox
          checked={error}
          onChange={(next) => setError(next === true)}
        >
          danger
        </MpCheckbox>
      </MpSpace>
      <MpTextarea
        value={value}
        onChange={(next) => setValue(next ?? "")}
        disabled={disabled}
        readOnly={readOnly}
        status={error ? "danger" : undefined}
      />
    </MpSpace>
  );
}
