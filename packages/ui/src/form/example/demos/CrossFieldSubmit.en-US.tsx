import { useId, useState } from "react";
import type { FormRule } from "@maple-design/ui-react/form";

const sameCode: FormRule = (value, { model }) => (value === model?.code ? true : "The pickup codes must match.");

export default function CrossFieldSubmit() {
  const id = useId();
  const [values, setValues] = useState({ code: "", confirmation: "" });
  const [saved, setSaved] = useState("");

  return <div>
    <MpForm id={id} layout="vertical" model={values}
      onSubmitSuccess={submitted => setSaved(String(submitted.code))}
      onSubmitFailed={() => setSaved("")}>
      <MpForm.Item field="code" label="Pickup code" required>
        <MpInput value={values.code} onValueChange={code => setValues(previous => ({ ...previous, code: code ?? "" }))} />
      </MpForm.Item>
      <MpForm.Item field="confirmation" label="Repeat pickup code" required rules={sameCode}>
        <MpInput value={values.confirmation} onValueChange={confirmation => setValues(previous => ({ ...previous, confirmation: confirmation ?? "" }))} />
      </MpForm.Item>
    </MpForm>
    <MpButton htmlType="submit" form={id}>Submit pickup code</MpButton>
    <output aria-label="Submitted code">{saved || "—"}</output>
  </div>;
}
