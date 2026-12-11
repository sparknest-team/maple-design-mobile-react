import { useState } from "react";
import type { RadioValue } from "@maple-design/ui-react/radio";

const options = [
  { label: "邮件", value: "email" },
  { label: "只读", value: "locked", readonly: true },
  { label: "禁用", value: "disabled", disabled: true },
  { label: "短信", value: "sms" },
];

export default function KeyboardGroup() {
  const [value, setValue] = useState<RadioValue | null>("email");
  return <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <p style={{ margin: 0 }}>Tab 进入分组；方向键循环，Home / End 跳到首尾。只读项可聚焦，不改变选值。</p>
    <MpRadio.Group value={value} onValueChange={setValue} options={options} aria-label="通知方式" />
    <p style={{ margin: 0 }}>当前值：{value}</p>
    <MpButton onClick={() => setValue(null)}>清空</MpButton>
  </section>;
}
