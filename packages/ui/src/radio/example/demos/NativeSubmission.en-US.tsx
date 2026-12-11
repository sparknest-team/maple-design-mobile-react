import { useId, useState } from "react";

export default function NativeSubmission() {
  const formId = useId();
  const [stopArrows, setStopArrows] = useState(false);
  const [submitted, setSubmitted] = useState<string>();

  return <div style={{ display: "grid", gap: 12 }}>
    <MpCheckbox checked={stopArrows} onValueChange={next => setStopArrows(next === true)}>Cancel arrow navigation</MpCheckbox>
    <MpRadio.Group name="speed" aria-label="Shipping speed">
      <MpRadio form={formId} required value="standard" onKeyDown={event => {
        if (stopArrows && event.key.startsWith("Arrow")) event.preventDefault();
      }}>Standard</MpRadio>
      <MpRadio form={formId} value="express" onKeyDown={event => {
        if (stopArrows && event.key.startsWith("Arrow")) event.preventDefault();
      }}>Express</MpRadio>
    </MpRadio.Group>
    <form id={formId} aria-label="Native delivery form" onSubmit={event => {
      event.preventDefault();
      setSubmitted(String(new FormData(event.currentTarget).get("speed")));
    }}>
      <MpButton htmlType="submit">Submit form</MpButton>
    </form>
    <output aria-label="Submitted form values">{submitted ?? "—"}</output>
  </div>;
}
