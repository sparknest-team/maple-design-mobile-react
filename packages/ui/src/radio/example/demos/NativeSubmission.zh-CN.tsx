import { useId, useState } from "react";

export default function NativeSubmission() {
  const formId = useId();
  const [stopArrows, setStopArrows] = useState(false);
  const [submitted, setSubmitted] = useState<string>();

  return <div style={{ display: "grid", gap: 12 }}>
    <MpCheckbox checked={stopArrows} onValueChange={next => setStopArrows(next === true)}>拦截方向键</MpCheckbox>
    <MpRadio.Group name="speed" aria-label="配送速度">
      <MpRadio form={formId} required value="standard" onKeyDown={event => {
        if (stopArrows && event.key.startsWith("Arrow")) event.preventDefault();
      }}>标准</MpRadio>
      <MpRadio form={formId} value="express" onKeyDown={event => {
        if (stopArrows && event.key.startsWith("Arrow")) event.preventDefault();
      }}>加急</MpRadio>
    </MpRadio.Group>
    <form id={formId} aria-label="原生配送表单" onSubmit={event => {
      event.preventDefault();
      setSubmitted(String(new FormData(event.currentTarget).get("speed")));
    }}>
      <MpButton htmlType="submit">提交表单</MpButton>
    </form>
    <output aria-label="表单提交值">{submitted ?? "—"}</output>
  </div>;
}
