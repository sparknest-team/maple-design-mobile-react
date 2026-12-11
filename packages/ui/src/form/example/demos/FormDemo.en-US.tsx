import { useState } from "react";

export default function NotificationSettings() {
  const [includePhone, setIncludePhone] = useState(false);
  const [locked, setLocked] = useState(true);
  const [delivery, setDelivery] = useState(false);
  const [urgent, setUrgent] = useState(true);
  const [saved, setSaved] = useState(false);
  return (
    <section>
      <button type="button" onClick={() => setLocked(previous => !previous)}>
        {locked ? "Enable editing" : "Lock form"}
      </button>
      <MpForm layout="horizontal" autoLabelWidth itemDivider labelAlign="start" disabled={locked} scrollToError="start" scrollToErrorOffsetY="12px" model={{ delivery, urgent }}
        onModelChange={next => { setDelivery(next.delivery === true); setUrgent(next.urgent === true); }}
        onReset={() => setSaved(false)} onSubmitSuccess={() => setSaved(true)}>
        <MpForm.Item field="delivery" tooltip="Get updates when your delivery status changes." label="Delivery updates" help="Unlock the form to change delivery updates.">
          <MpSwitch value={delivery} onChange={value => { setDelivery(value === true); setSaved(false); }} />
        </MpForm.Item>
        <MpForm.Item label="Urgent updates" field="urgent" disabled={false} rules={(value: unknown) => value === true || "Enable urgent updates to save."}>
          <MpSwitch value={urgent} onChange={value => { setUrgent(value === true); setSaved(false); }} />
        </MpForm.Item>
        <button type="submit">Save settings</button>
        <button type="reset">Reset settings</button>
        {saved && <p role="status">Settings saved.</p>}
      </MpForm>
      <section aria-label="Delivery contact">
        <label><input type="checkbox" checked={includePhone} onChange={event => setIncludePhone(event.target.checked)}/> Add a phone number</label>
        <MpForm.Item label="Delivery contact">
          <input type="email" aria-label={includePhone ? "Email address" : undefined}/>
          {includePhone && <input type="tel" aria-label="Phone number"/>}
        </MpForm.Item>
      </section>
    </section>
  );
}
