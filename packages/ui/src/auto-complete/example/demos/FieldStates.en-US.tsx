import { useState } from "react";

const options = [
  { value: "Engineering" },
  { value: "Engineering platform" },
  { value: "Design" },
];

export default function FieldStates() {
  const [disabled, setDisabled] = useState(false);
  const [readonly, setReadonly] = useState(false);
  const [danger, setDanger] = useState(false);
  const [value, setValue] = useState<string | null>("Engineering");
  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox
          checked={disabled}
          onChange={(next) => setDisabled(Boolean(next))}
        >
          disabled
        </MpCheckbox>
        <MpCheckbox
          checked={readonly}
          onChange={(next) => setReadonly(Boolean(next))}
        >
          readonly
        </MpCheckbox>
        <MpCheckbox
          checked={danger}
          onChange={(next) => setDanger(Boolean(next))}
        >
          danger
        </MpCheckbox>
      </MpSpace>
      <MpAutoComplete
        value={value}
        onChange={setValue}
        options={options}
        clearable
        disabled={disabled}
        readOnly={readonly}
        status={danger ? "danger" : undefined}
        aria-label="Suggestions"
      />
    </MpSpace>
  );
}
