import { useRef, useState } from "react";
import type { FormInstance } from "@maple-design/ui-react/form";

export default function FormVerticalLabel() {
  const formRef = useRef<FormInstance>(null);
  const [formData, setFormData] = useState({ username: "", password: "" });

  return (
    <MpForm ref={formRef} model={formData} layout="vertical">
      <MpFormItem
        field="username"
        label="用户名"
        required
        rules={[(value) => Boolean(value) || "用户名不能为空"]}
        validateTrigger={["input", "change"]}
      >
        <MpInput
          value={formData.username}
          placeholder="请输入"
          onValueChange={(v) => setFormData((prev) => ({ ...prev, username: v ?? "" }))}
        />
      </MpFormItem>
      <MpFormItem
        field="password"
        label="密码"
        help="至少 8 位"
        rules={[
          (value) => Boolean(value) || "密码不能为空",
          (value) => String(value ?? "").length >= 8 || "密码长度不能低于 8 位",
        ]}
      >
        <MpInput
          value={formData.password}
          type="password"
          placeholder="请输入"
          onValueChange={(v) => setFormData((prev) => ({ ...prev, password: v ?? "" }))}
        />
      </MpFormItem>
      <MpButton block status="primary" onClick={() => void formRef.current?.validate()}>
        校验
      </MpButton>
    </MpForm>
  );
}
