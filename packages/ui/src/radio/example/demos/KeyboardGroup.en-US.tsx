import { useState } from "react";
import type { RadioValue } from "@maple-design/ui-react/radio";

const options = [
  { label: "Email", value: "email" },
  { label: "Readonly", value: "locked", readonly: true },
  { label: "Disabled", value: "disabled", disabled: true },
  { label: "SMS", value: "sms" },
];

export default function KeyboardGroup() {
  const [value, setValue] = useState<RadioValue | null>("email");
  return <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <p style={{ margin: 0 }}>Tab enters the group. Arrow keys cycle; Home / End focus the first / last item. Readonly items receive focus without changing the value.</p>
    <MpRadio.Group value={value} onValueChange={setValue} options={options} aria-label="Notification channel" />
    <p style={{ margin: 0 }}>Current value: {value}</p>
    <MpButton onClick={() => setValue(null)}>Clear</MpButton>
  </section>;
}
