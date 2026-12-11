import { useState } from "react";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

export default function VerticalLayout() {
  const [value, setValue] = useState<CheckboxValue[] | null>([]);
  return <>
    <MpCheckbox.Group orientation="vertical" value={value} onValueChange={setValue}>
      <MpCheckbox value={0}>吃饭</MpCheckbox>
      <MpCheckbox value={1}>睡觉</MpCheckbox>
    </MpCheckbox.Group>
    <div style={{ marginTop: 10 }}>当前的值: {JSON.stringify(value, null, 2)}</div>
  </>;
}
