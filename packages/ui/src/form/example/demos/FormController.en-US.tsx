import { useRef, useState } from "react";
import type { FormInstance } from "@maple-design/ui-react/form";

export default function FormController() {
  const formRef = useRef<FormInstance>(null);
  const [formData, setFormData] = useState({ username: "" });
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);

  return (
    <>
      <MpForm
        ref={formRef}
        model={formData}
        disabled={disabled}
        readOnly={readOnly}
        onModelChange={(next) => setFormData({ username: String(next.username ?? "") })}
      >
        <MpFormItem field="username" rules={[(value) => Boolean(value) || "Username is required"]}>
          <MpInput
            value={formData.username}
            placeholder="Username"
            onValueChange={(v) => setFormData({ username: v ?? "" })}
          />
        </MpFormItem>
      </MpForm>

      <MpSpace direction="column" size={[14, 0]}>
        <MpButton block status="danger" onClick={() => formRef.current?.resetFields()}>
          Reset fields
        </MpButton>
        <MpButton block status="warning" onClick={() => formRef.current?.clearValidate()}>
          Clear validation
        </MpButton>
        <MpButton block status="success" onClick={() => void formRef.current?.validate()}>
          Validate
        </MpButton>
        <MpButton block status="info" onClick={() => setDisabled((prev) => !prev)}>
          Toggle disabled
        </MpButton>
        <MpButton block status="primary" onClick={() => setReadOnly((prev) => !prev)}>
          Toggle readonly
        </MpButton>
      </MpSpace>
    </>
  );
}
