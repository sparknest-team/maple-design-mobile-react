import { useId, useState } from "react";

export default function RadioNativeReset() {
  const formId = useId();
  const [method, setMethod] = useState("door");
  const [blocked, setBlocked] = useState(false);

  return <section>
    <form id={formId} aria-label="配送表单" onReset={event => {
      if (blocked) event.preventDefault();
    }} />

    <MpRadio.Group aria-label="配送速度" name="speed" defaultValue="standard">
      <MpRadio form={formId} value="standard">标准配送</MpRadio>
      <MpRadio form={formId} value="express">加急配送</MpRadio>
    </MpRadio.Group>
    <MpRadio.Group aria-label="取货方式" name="method" value={method}
      onValueChange={value => setMethod(String(value))}>
      <MpRadio form={formId} value="door">送到门口</MpRadio>
      <MpRadio form={formId} value="locker">放入自提柜</MpRadio>
    </MpRadio.Group>
    <MpCheckbox checked={blocked} onValueChange={next => setBlocked(next === true)}>阻止重置</MpCheckbox>
    <MpButton htmlType="reset" form={formId}>重置配送表单</MpButton>
  </section>;
}
