import { useState } from "react";
import type { RadioValue } from "@maple-design/ui-react/radio";

export default function NativeControls() {
  const [value, setValue] = useState<RadioValue | null>("email");
  return <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <p style={{ margin: 0 }}>Icons and native input attributes</p>
    <MpRadio.Group value={value} onValueChange={setValue} name="channel" aria-label="Notification channel">
      <MpRadio value="email" id="radio-email" iconSize={24} checkedColor="rebeccapurple"
        checkedIcon={<span aria-hidden="true">●</span>} uncheckedIcon={<span aria-hidden="true">○</span>}>Email</MpRadio>
      <MpRadio value="sms">SMS</MpRadio>
      <MpRadio value="readonly" readOnly>Readonly</MpRadio>
    </MpRadio.Group>
    <p style={{ margin: 0 }}>Current value: {value}</p>
  </section>;
}
