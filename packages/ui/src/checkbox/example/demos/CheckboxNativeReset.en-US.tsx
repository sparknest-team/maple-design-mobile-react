import { useId, useState } from "react";

export default function CheckboxNativeReset() {
  const weekdays = useId();
  const weekends = useId();
  const [summary, setSummary] = useState(false);
  const [blockReset, setBlockReset] = useState(false);

  return <section>
    <form id={weekdays} aria-label="Weekday form" onReset={event => {
      if (blockReset) event.preventDefault();
    }} />
    <form id={weekends} aria-label="Weekend form" />

    <MpCheckbox.Group name="day" defaultValue={["mon"]}>
      <MpCheckbox form={weekdays} value="mon">Monday</MpCheckbox>
      <MpCheckbox form={weekdays} value="tue">Tuesday</MpCheckbox>
      <MpCheckbox form={weekends} value="sat">Saturday</MpCheckbox>
    </MpCheckbox.Group>
    <MpCheckbox form={weekdays} name="reminder" defaultChecked>Send reminders</MpCheckbox>
    <MpCheckbox form={weekdays} name="summary" checked={summary}
      onValueChange={next => setSummary(Boolean(next))}>Email summary</MpCheckbox>
    <MpCheckbox checked={blockReset} onValueChange={next => setBlockReset(next === true)}>Block weekday reset</MpCheckbox>
    <MpButton htmlType="reset" form={weekdays}>Reset weekdays</MpButton>
    <MpButton htmlType="reset" form={weekends}>Reset weekends</MpButton>
  </section>;
}
