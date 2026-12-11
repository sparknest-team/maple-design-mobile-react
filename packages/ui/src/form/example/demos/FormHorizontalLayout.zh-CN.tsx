import { useState } from "react";

export default function FormHorizontalLayout() {
  const [formData, setFormData] = useState({ username: "", department: "" });

  return (
    <MpForm model={formData} layout="horizontal">
      <MpFormItem field="username" label="用户名" required>
        <MpInput
          value={formData.username}
          placeholder="请输入"
          onValueChange={(v) => setFormData((prev) => ({ ...prev, username: v ?? "" }))}
        />
      </MpFormItem>
      <MpFormItem field="department" label="部门">
        <MpSelect
          value={formData.department}
          placeholder="请选择"
          onValueChange={(v) => setFormData((prev) => ({ ...prev, department: typeof v === "string" ? v : "" }))}
        >
          <MpOption value="产品部" label="产品部" />
          <MpOption value="研发部" label="研发部" />
        </MpSelect>
      </MpFormItem>
    </MpForm>
  );
}
