import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";
const options = [
  { label: "研发", value: "dev" },
  { label: "设计", value: "design" },
  { label: "运营", value: "ops", disabled: true },
];
export default function SelectFieldStates() {
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [error, setError] = useState(false);
  const [value, setValue] = useState<SelectProps["value"]>("design");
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
      <MpSelect
        value={value}
        onChange={setValue}
        options={options}
        clearable
        disabled={disabled}
        readOnly={readOnly}
        status={error ? "danger" : undefined}
        aria-label="选择部门"
      />
    </MpSpace>
  );
}
