import { useState } from "react";

export default function FormFloatingPlaceholder() {
  const [formData, setFormData] = useState({ username: "", password: "" });

  return (
    <MpForm model={formData}>
      <MpFormItem field="username" required rules={[(value) => Boolean(value) || "Username is required"]}>
        <MpInput
          value={formData.username}
          placeholder="Username"
          onValueChange={(v) => setFormData((prev) => ({ ...prev, username: v ?? "" }))}
        />
      </MpFormItem>
      <MpFormItem field="password" rules={[(value) => Boolean(value) || "Password is required"]}>
        <MpInput
          value={formData.password}
          type="password"
          placeholder="Password"
          onValueChange={(v) => setFormData((prev) => ({ ...prev, password: v ?? "" }))}
        />
      </MpFormItem>
    </MpForm>
  );
}
