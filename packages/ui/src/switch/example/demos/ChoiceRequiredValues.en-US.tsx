import { useState } from "react";

export default function ChoiceRequiredValues() {
  const [accepted, setAccepted] = useState(false);
  const [channel, setChannel] = useState(0);
  const [reminders, setReminders] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <section aria-label="Confirm delivery preferences">
      <MpForm model={{ accepted, channel, reminders }} emptyValues={[null]}
        onSubmitSuccess={() => setSaved(true)}>
        <MpForm.Item field="accepted" label="Delivery terms" required validateTrigger={[]}>
          <MpCheckbox checked={accepted} onValueChange={value => setAccepted(value === true)}
            editMode="direct" emptyValues={[false]}>Accept the delivery terms</MpCheckbox>
        </MpForm.Item>
        <MpForm.Item field="channel" label="Notification channel" required validateTrigger={[]}>
          <MpRadio.Group value={channel} onValueChange={value => setChannel(Number(value))}
            editMode="direct" emptyValues={[0]}>
            <MpRadio value={0}>Unassigned</MpRadio>
            <MpRadio value={1}>Email</MpRadio>
          </MpRadio.Group>
        </MpForm.Item>
        <MpForm.Item field="reminders" label="Delivery reminders" required validateTrigger={[]}>
          <MpSwitch value={reminders} onValueChange={value => setReminders(value === true)}
            editMode="direct" emptyValues={[false]} aria-label="Enable delivery reminders" />
        </MpForm.Item>
        <MpButton htmlType="submit">Save delivery preferences</MpButton>
      </MpForm>
      <p>Save status <output>{saved ? "Saved" : "Pending"}</output></p>
    </section>
  );
}
