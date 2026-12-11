import { useState } from "react";

export default function GroupLayout() {
  const [vertical, setVertical] = useState(false);
  return <div style={{ display: "grid", gap: 12 }}>
    <MpCheckbox checked={vertical} onValueChange={next => setVertical(next === true)}>Vertical layout</MpCheckbox>
    <MpCheckbox.Group orientation={vertical ? "vertical" : "horizontal"} defaultValue={["email"]} aria-label="Notification channels">
      <MpCheckbox value="email">Email</MpCheckbox>
      <MpCheckbox value="sms">SMS</MpCheckbox>
      <MpCheckbox value="push">App notifications</MpCheckbox>
    </MpCheckbox.Group>
  </div>;
}
