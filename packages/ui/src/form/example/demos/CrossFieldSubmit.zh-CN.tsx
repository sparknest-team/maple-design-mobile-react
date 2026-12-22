import { useId, useState } from "react";
import type { FormRule } from "@maple-design/ui-react/form";

const sameCode: FormRule = (value, { model }) => (value === model?.code ? true : "两个提货编号需一致。");

export default function CrossFieldSubmit() {
  const id = useId();
  const [values, setValues] = useState({ code: "", confirmation: "" });
  const [saved, setSaved] = useState("");

  return <div>
    <MpForm id={id} layout="vertical" model={values}
      onSubmitSuccess={submitted => setSaved(String(submitted.code))}
      onSubmitFailed={() => setSaved("")}>
      <MpForm.Item field="code" label="提货编号" required>
        <MpInput value={values.code} onValueChange={code => setValues(previous => ({ ...previous, code: code ?? "" }))} />
      </MpForm.Item>
      <MpForm.Item field="confirmation" label="再次输入编号" required rules={sameCode}>
        <MpInput value={values.confirmation} onValueChange={confirmation => setValues(previous => ({ ...previous, confirmation: confirmation ?? "" }))} />
      </MpForm.Item>
    </MpForm>
    <MpButton htmlType="submit" form={id}>提交提货编号</MpButton>
    <output aria-label="已提交编号">{saved || "—"}</output>
  </div>;
}
