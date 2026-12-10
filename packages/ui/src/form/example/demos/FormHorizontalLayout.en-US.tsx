import { useState } from "react";

export default function FormHorizontalLayout() {
  const [formData, setFormData] = useState({ username: "", department: "" });

  return (
    <MpForm model={formData} layout="horizontal">
      <MpFormItem field="username" label="Username" required>
        <MpInput
          value={formData.username}
          placeholder="Enter a value"
          onValueChange={(v) => setFormData((prev) => ({ ...prev, username: v ?? "" }))}
        />
      </MpFormItem>
      <MpFormItem field="department" label="Department">
        <MpSelect
          value={formData.department}
          placeholder="Select"
          onValueChange={(v) => setFormData((prev) => ({ ...prev, department: typeof v === "string" ? v : "" }))}
        >
          <MpOption value="Product" label="Product" />
          <MpOption value="Engineering" label="Engineering" />
        </MpSelect>
      </MpFormItem>
    </MpForm>
  );
}
