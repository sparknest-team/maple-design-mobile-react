import { useState } from "react";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

export default function MaxChecked() {
  const [selected, setSelected] = useState<CheckboxValue[] | null>([]);
  return <>
    <MpCheckbox.Group max={1} value={selected} onValueChange={setSelected}>
      <MpCheckbox value={0}>Eat</MpCheckbox>
      <MpCheckbox value={1}>Sleep</MpCheckbox>
    </MpCheckbox.Group>
    <div style={{ height: 40 }} />
  </>;
}
