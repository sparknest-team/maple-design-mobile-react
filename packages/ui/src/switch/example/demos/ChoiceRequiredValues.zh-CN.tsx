import { useState } from "react";

export default function ChoiceRequiredValues() {
  const [accepted, setAccepted] = useState(false);
  const [channel, setChannel] = useState(0);
  const [reminders, setReminders] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <section aria-label="确认配送偏好">
      <MpForm model={{ accepted, channel, reminders }} emptyValues={[null]}
        onSubmitSuccess={() => setSaved(true)}>
        <MpForm.Item field="accepted" label="配送条款" required validateTrigger={[]}>
          <MpCheckbox checked={accepted} onValueChange={value => setAccepted(value === true)}
            editMode="direct" emptyValues={[false]}>接受配送条款</MpCheckbox>
        </MpForm.Item>
        <MpForm.Item field="channel" label="通知渠道" required validateTrigger={[]}>
          <MpRadio.Group value={channel} onValueChange={value => setChannel(Number(value))}
            editMode="direct" emptyValues={[0]}>
            <MpRadio value={0}>未设置</MpRadio>
            <MpRadio value={1}>电子邮件</MpRadio>
          </MpRadio.Group>
        </MpForm.Item>
        <MpForm.Item field="reminders" label="配送提醒" required validateTrigger={[]}>
          <MpSwitch value={reminders} onValueChange={value => setReminders(value === true)}
            editMode="direct" emptyValues={[false]} aria-label="开启配送提醒" />
        </MpForm.Item>
        <MpButton htmlType="submit">保存配送偏好</MpButton>
      </MpForm>
      <p>保存状态 <output>{saved ? "已保存" : "待确认"}</output></p>
    </section>
  );
}
