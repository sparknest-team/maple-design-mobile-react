import { useState } from "react";

const options = [{ value: "研发" }, { value: "研发平台" }, { value: "设计" }];

export default function FieldStates() {
  const [disabled, setDisabled] = useState(false);
  const [readonly, setReadonly] = useState(false);
  const [danger, setDanger] = useState(false);
  const [value, setValue] = useState<string | null>("研发");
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
          checked={danger}
          onValueChange={(next) => setDanger(Boolean(next))}
        >
          danger
        </MpCheckbox>
      </MpSpace>
      <MpAutoComplete
        value={value}
        onValueChange={setValue}
        options={options}
        clearable
        disabled={disabled}
        readOnly={readonly}
        status={danger ? "danger" : undefined}
        aria-label="输入建议"
      />
    </MpSpace>
  );
}
