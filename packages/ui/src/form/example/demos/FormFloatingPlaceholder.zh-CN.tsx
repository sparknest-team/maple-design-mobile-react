import { useState } from "react";

export default function FormFloatingPlaceholder() {
  const [formData, setFormData] = useState({ username: "", password: "" });

  return (
    <MpForm model={formData}>
      <MpFormItem field="username" required rules={[(value) => Boolean(value) || "用户名不能为空"]}>
        <MpInput
          value={formData.username}
          placeholder="用户名"
          onValueChange={(v) => setFormData((prev) => ({ ...prev, username: v ?? "" }))}
        />
      </MpFormItem>
      <MpFormItem field="password" rules={[(value) => Boolean(value) || "密码不能为空"]}>
        <MpInput
          value={formData.password}
          type="password"
          placeholder="密码"
          onValueChange={(v) => setFormData((prev) => ({ ...prev, password: v ?? "" }))}
        />
      </MpFormItem>
    </MpForm>
  );
}
