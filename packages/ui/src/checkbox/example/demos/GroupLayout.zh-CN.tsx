import { useState } from "react";

export default function GroupLayout() {
  const [vertical, setVertical] = useState(false);
  return <div style={{ display: "grid", gap: 12 }}>
    <MpCheckbox checked={vertical} onValueChange={next => setVertical(next === true)}>垂直布局</MpCheckbox>
    <MpCheckbox.Group orientation={vertical ? "vertical" : "horizontal"} defaultValue={["email"]} aria-label="通知渠道">
      <MpCheckbox value="email">邮件</MpCheckbox>
      <MpCheckbox value="sms">短信</MpCheckbox>
      <MpCheckbox value="push">应用推送</MpCheckbox>
    </MpCheckbox.Group>
  </div>;
}
