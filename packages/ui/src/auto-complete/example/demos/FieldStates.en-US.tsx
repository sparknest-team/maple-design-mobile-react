import { useState } from "react";
const options = [
  { value: "Engineering" },
  { value: "Engineering platform" },
  { value: "Design" },
];

export default function FieldStates() {
  const [disabled, setDisabled] = useState(false);
  const [readonly, setReadonly] = useState(false);
  const [error, setError] = useState(false);
  const [value, setValue] = useState<string | null>("Engineering");
  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox
          checked={disabled}
          onValueChange={(next) => setDisabled(Boolean(next))}
        >
          disabled
        </MpCheckbox>
        <MpCheckbox
          checked={readonly}
          onValueChange={(next) => setReadonly(Boolean(next))}
        >
          readonly
        </MpCheckbox>
        <MpCheckbox
          checked={error}
          onValueChange={(next) => setError(Boolean(next))}
        >
          error
        </MpCheckbox>
      </MpSpace>
      <MpAutoComplete
        value={value}
        onValueChange={setValue}
        options={options}
        clearable
        disabled={disabled}
        readOnly={readonly}
        status={error ? "danger" : undefined}
        aria-label="Suggestions"
      />
    </MpSpace>
  );
}
