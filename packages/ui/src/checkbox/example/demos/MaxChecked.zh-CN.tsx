import { useState } from "react";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

export default function MaxChecked() {
  const [selected, setSelected] = useState<CheckboxValue[] | null>([]);
  return <>
    <MpCheckbox.Group max={1} value={selected} onValueChange={setSelected}>
      <MpCheckbox value={0}>吃饭</MpCheckbox>
      <MpCheckbox value={1}>睡觉</MpCheckbox>
    </MpCheckbox.Group>
    <div style={{ height: 40 }} />
  </>;
}
