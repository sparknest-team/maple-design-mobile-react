import { useId, useState } from "react";

export default function CheckboxNativeReset() {
  const weekdays = useId();
  const weekends = useId();
  const [summary, setSummary] = useState(false);
  const [blockReset, setBlockReset] = useState(false);

  return <section>
    <form id={weekdays} aria-label="工作日表单" onReset={event => {
      if (blockReset) event.preventDefault();
    }} />
    <form id={weekends} aria-label="周末表单" />

    <MpCheckbox.Group name="day" defaultValue={["mon"]}>
      <MpCheckbox form={weekdays} value="mon">周一</MpCheckbox>
      <MpCheckbox form={weekdays} value="tue">周二</MpCheckbox>
      <MpCheckbox form={weekends} value="sat">周六</MpCheckbox>
    </MpCheckbox.Group>
    <MpCheckbox form={weekdays} name="reminder" defaultChecked>发送提醒</MpCheckbox>
    <MpCheckbox form={weekdays} name="summary" checked={summary}
      onValueChange={next => setSummary(Boolean(next))}>邮件摘要</MpCheckbox>
    <MpCheckbox checked={blockReset} onValueChange={next => setBlockReset(next === true)}>阻止工作日重置</MpCheckbox>
    <MpButton htmlType="reset" form={weekdays}>重置工作日</MpButton>
    <MpButton htmlType="reset" form={weekends}>重置周末</MpButton>
  </section>;
}
