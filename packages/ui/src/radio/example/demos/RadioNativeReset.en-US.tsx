import { useId, useState } from "react";

export default function RadioNativeReset() {
  const formId = useId();
  const [method, setMethod] = useState("door");
  const [blocked, setBlocked] = useState(false);

  return <section>
    <form id={formId} aria-label="Shipping form" onReset={event => {
      if (blocked) event.preventDefault();
    }} />

    <MpRadio.Group aria-label="Shipping speed" name="speed" defaultValue="standard">
      <MpRadio form={formId} value="standard">Standard shipping</MpRadio>
      <MpRadio form={formId} value="express">Express shipping</MpRadio>
    </MpRadio.Group>
    <MpRadio.Group aria-label="Pickup method" name="method" value={method}
      onValueChange={value => setMethod(String(value))}>
      <MpRadio form={formId} value="door">At the door</MpRadio>
      <MpRadio form={formId} value="locker">In a locker</MpRadio>
    </MpRadio.Group>
    <MpCheckbox checked={blocked} onValueChange={next => setBlocked(next === true)}>Block reset</MpCheckbox>
    <MpButton htmlType="reset" form={formId}>Reset shipping form</MpButton>
  </section>;
}
