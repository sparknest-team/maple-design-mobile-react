import { useState } from "react";

export default function NotificationSettings() {
  const [includePhone, setIncludePhone] = useState(false);
  const [locked, setLocked] = useState(true);
  const [delivery, setDelivery] = useState(false);
  const [urgent, setUrgent] = useState(true);
  const [saved, setSaved] = useState(false);
  return (
    <section>
      <MpCheckbox checked={locked} onValueChange={next => setLocked(next === true)}>
        锁定表单
      </MpCheckbox>
      <MpForm layout="horizontal" autoLabelWidth itemDivider labelAlign="start" disabled={locked} scrollToError="start" scrollToErrorOffsetY="12px" model={{ delivery, urgent }}
        onModelChange={next => { setDelivery(next.delivery === true); setUrgent(next.urgent === true); }}
        onReset={() => setSaved(false)} onSubmitSuccess={() => setSaved(true)}>
        <MpForm.Item field="delivery" tooltip="配送状态变化时接收通知。" label="配送通知" help="解锁后可以修改配送通知。">
          <MpSwitch value={delivery} onChange={value => { setDelivery(value === true); setSaved(false); }} />
        </MpForm.Item>
        <MpForm.Item label="紧急通知" field="urgent" disabled={false} rules={(value: unknown) => value === true || "请开启紧急通知后再保存。"}>
          <MpSwitch value={urgent} onChange={value => { setUrgent(value === true); setSaved(false); }} />
        </MpForm.Item>
        <MpSpace wrap>
          <MpButton htmlType="submit">保存设置</MpButton>
          <MpButton htmlType="reset">重置设置</MpButton>
        </MpSpace>
        {saved && <p role="status">设置已保存。</p>}
      </MpForm>
      <section aria-label="配送联系方式">
        <MpCheckbox checked={includePhone} onValueChange={next => setIncludePhone(next === true)}>添加联系电话</MpCheckbox>
        <MpForm.Item label="配送联系方式">
          <MpInput editMode="direct" type="email" aria-label={includePhone ? "电子邮箱" : undefined}/>
          {includePhone && <MpInput editMode="direct" type="tel" aria-label="联系电话"/>}
        </MpForm.Item>
      </section>
    </section>
  );
}
