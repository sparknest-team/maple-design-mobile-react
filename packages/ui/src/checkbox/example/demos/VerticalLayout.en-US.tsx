import { useState } from "react";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

export default function VerticalLayout() {
  const [value, setValue] = useState<CheckboxValue[] | null>([]);
  return <>
    <MpCheckbox.Group orientation="vertical" value={value} onValueChange={setValue}>
      <MpCheckbox value={0}>Eat</MpCheckbox>
      <MpCheckbox value={1}>Sleep</MpCheckbox>
    </MpCheckbox.Group>
    <div style={{ marginTop: 10 }}>Current value: {JSON.stringify(value, null, 2)}</div>
  </>;
}
