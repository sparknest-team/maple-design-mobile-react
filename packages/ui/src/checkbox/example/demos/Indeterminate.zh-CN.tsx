import { useState } from "react";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

export default function Indeterminate() {
  const [selected, setSelected] = useState<CheckboxValue[]>(["a"]);
  const all = selected.length === 2;
  const mixed = selected.length > 0 && !all;
  return <MpSpace direction="column">
    <MpCheckbox checked={all} indeterminate={mixed}
      onValueChange={next => setSelected(next === true ? ["a", "b"] : [])}>
      全选（半选状态由业务值计算）
    </MpCheckbox>
    <MpCheckbox.Group value={selected} onValueChange={next => setSelected(next ?? [])} options={[
      { label: "设备 A", value: "a" },
      { label: "设备 B", value: "b" },
    ]} />
  </MpSpace>;
}
