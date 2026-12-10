import { useId, useState } from "react";

export default function NativeSubmission() {
  const formId = useId();
  const checkboxId = useId();
  const [submitted, setSubmitted] = useState<string>();

  return <div style={{ display: "grid", gap: 10 }}>
    <div>
      <MpCheckbox id={checkboxId} name="terms" value="accepted" required form={formId} />
      <label htmlFor={checkboxId}>同意配送条款</label>
    </div>
    <MpCheckbox.Group name="channel" defaultValue={["email"]} aria-label="通知渠道">
      <MpCheckbox value="email" form={formId}>邮件</MpCheckbox>
      <MpCheckbox value="sms" form={formId}>短信</MpCheckbox>
    </MpCheckbox.Group>
    <form id={formId} aria-label="原生配送表单" onSubmit={event => {
      event.preventDefault();
      setSubmitted(new URLSearchParams([...new FormData(event.currentTarget)].map(
        ([name, value]) => [name, String(value)],
      )).toString());
    }}>
      <MpButton htmlType="submit">提交表单</MpButton>
    </form>
    <output aria-label="表单提交值">{submitted ?? "—"}</output>
  </div>;
}
