import { useState } from "react";
import type { PickerValue } from "@maple-design/ui-react/picker";

const columns = [[{ text: "A" }, { text: "B" }, { text: "C" }]];

export default function DisabledPicker() {
  const [disabled, setDisabled] = useState(true);
  const [value, setValue] = useState<PickerValue[]>(["A"]);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpCheckbox checked={disabled} editMode="direct" onValueChange={(next) => setDisabled(next === true)}>
        禁用选择器
      </MpCheckbox>
      <MpPicker value={value} onValueChange={setValue} columns={columns} disabled={disabled} toolbar={false} />
      <output aria-label="选择器值">{value[0]}</output>
    </MpSpace>
  );
}
