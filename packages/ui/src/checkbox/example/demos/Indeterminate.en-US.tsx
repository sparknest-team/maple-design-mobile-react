import { useState } from "react";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

export default function Indeterminate() {
  const [selected, setSelected] = useState<CheckboxValue[]>(["a"]);
  const all = selected.length === 2;
  const mixed = selected.length > 0 && !all;
  return <MpSpace direction="column">
    <MpCheckbox checked={all} indeterminate={mixed}
      onValueChange={next => setSelected(next === true ? ["a", "b"] : [])}>
      Check all (mixed state derives from selected values)
    </MpCheckbox>
    <MpCheckbox.Group value={selected} onValueChange={next => setSelected(next ?? [])} options={[
      { label: "Device A", value: "a" },
      { label: "Device B", value: "b" },
    ]} />
  </MpSpace>;
}
