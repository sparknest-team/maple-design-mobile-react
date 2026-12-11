import { useState } from "react";

export default function FormHelpExtra() {
  const [formData, setFormData] = useState({ email: "" });

  return (
    <MpForm model={formData}>
      <MpFormItem field="email" label="邮箱" help="用于接收通知" extra="选填">
        <MpInput
          value={formData.email}
          placeholder="请输入"
          onValueChange={(v) => setFormData({ email: v ?? "" })}
        />
      </MpFormItem>
    </MpForm>
  );
}
