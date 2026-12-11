import { useId, useState } from "react";

export default function NativeSubmission() {
  const formId = useId();
  const checkboxId = useId();
  const [submitted, setSubmitted] = useState<string>();

  return <div style={{ display: "grid", gap: 10 }}>
    <div>
      <MpCheckbox id={checkboxId} name="terms" value="accepted" required form={formId} />
      <label htmlFor={checkboxId}>Accept delivery terms</label>
    </div>
    <MpCheckbox.Group name="channel" defaultValue={["email"]} aria-label="Notification channels">
      <MpCheckbox value="email" form={formId}>Email</MpCheckbox>
      <MpCheckbox value="sms" form={formId}>SMS</MpCheckbox>
    </MpCheckbox.Group>
    <form id={formId} aria-label="Native delivery form" onSubmit={event => {
      event.preventDefault();
      setSubmitted(new URLSearchParams([...new FormData(event.currentTarget)].map(
        ([name, value]) => [name, String(value)],
      )).toString());
    }}>
      <MpButton htmlType="submit">Submit form</MpButton>
    </form>
    <output aria-label="Submitted form values">{submitted ?? "—"}</output>
  </div>;
}
