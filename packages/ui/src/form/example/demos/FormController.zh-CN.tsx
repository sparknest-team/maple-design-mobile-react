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
        <MpFormItem field="username" rules={[(value) => Boolean(value) || "用户名不能为空"]}>
          <MpInput
            value={formData.username}
            placeholder="请输入用户名"
            onValueChange={(v) => setFormData({ username: v ?? "" })}
          />
        </MpFormItem>
      </MpForm>

      <MpSpace direction="column" size={["4vmin", 0]}>
        <MpButton block status="danger" onClick={() => formRef.current?.resetFields()}>
          清空表单
        </MpButton>
        <MpButton block status="warning" onClick={() => formRef.current?.clearValidate()}>
          清空验证
        </MpButton>
        <MpButton block status="success" onClick={() => void formRef.current?.validate()}>
          触发验证
        </MpButton>
        <MpButton block status="info" onClick={() => setDisabled((prev) => !prev)}>
          表单禁用
        </MpButton>
        <MpButton block status="primary" onClick={() => setReadOnly((prev) => !prev)}>
          表单只读
        </MpButton>
      </MpSpace>
    </>
  );
}
