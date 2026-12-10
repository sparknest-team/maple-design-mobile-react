import { useState } from "react";
import type { RadioValue } from "@maple-design/ui-react/radio";

export default function VerticalLayout() {
  const [value, setValue] = useState<RadioValue | null>(0);
  return <>
    <MpRadio.Group value={value} onValueChange={setValue} orientation="vertical">
      <MpRadio value={0}>Eat</MpRadio>
      <MpRadio value={1}>Sleep</MpRadio>
    </MpRadio.Group>
    <div style={{ marginTop: 10 }}>Current value: {String(value)}</div>
    <div style={{ height: 40 }} />
  </>;
}
