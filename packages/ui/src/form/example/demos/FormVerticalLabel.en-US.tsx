import { useRef, useState } from "react";
import type { FormInstance } from "@maple-design/ui-react/form";

export default function FormVerticalLabel() {
  const formRef = useRef<FormInstance>(null);
  const [formData, setFormData] = useState({ username: "", password: "" });

  return (
    <MpForm ref={formRef} model={formData} layout="vertical">
      <MpFormItem
        field="username"
        label="Username"
        required
        rules={[(value) => Boolean(value) || "Username is required"]}
        validateTrigger={["input", "change"]}
      >
        <MpInput
          value={formData.username}
          placeholder="Enter a value"
          onValueChange={(v) => setFormData((prev) => ({ ...prev, username: v ?? "" }))}
        />
      </MpFormItem>
      <MpFormItem
        field="password"
        label="Password"
        help="At least 8 characters"
        rules={[
          (value) => Boolean(value) || "Password is required",
          (value) => String(value ?? "").length >= 8 || "Password must be at least 8 characters",
        ]}
      >
        <MpInput
          value={formData.password}
          type="password"
          placeholder="Enter a value"
          onValueChange={(v) => setFormData((prev) => ({ ...prev, password: v ?? "" }))}
        />
      </MpFormItem>
      <MpButton block status="primary" onClick={() => void formRef.current?.validate()}>
        Validate
      </MpButton>
    </MpForm>
  );
}
