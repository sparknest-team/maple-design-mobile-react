import { useState } from "react";
import type { CascaderModel } from "@maple-design/ui-react/cascader";

const options = [{
  label: "East China", value: "east",
  children: [{ label: "Shanghai", value: "shanghai" }, { label: "Hangzhou", value: "hangzhou" }],
}];

export default function FieldStates() {
  const [value, setValue] = useState<CascaderModel | null | undefined>("shanghai");
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [error, setError] = useState(false);
  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>Disabled</MpCheckbox>
        <MpCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>Read-only</MpCheckbox>
        <MpCheckbox checked={error} onValueChange={next => setError(next === true)}>Danger</MpCheckbox>
      </MpSpace>
      <MpCascader clearable options={options} value={value} onValueChange={setValue}
        disabled={disabled} readOnly={readOnly} status={error ? "danger" : undefined} />
    </MpSpace>
  );
}
