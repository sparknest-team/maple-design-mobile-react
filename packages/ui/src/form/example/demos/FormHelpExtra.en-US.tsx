import { useState } from "react";

export default function FormHelpExtra() {
  const [formData, setFormData] = useState({ email: "" });

  return (
    <MpForm model={formData}>
      <MpFormItem field="email" label="Email" help="Used for notifications" extra="Optional">
        <MpInput
          value={formData.email}
          placeholder="Enter a value"
          onValueChange={(v) => setFormData({ email: v ?? "" })}
        />
      </MpFormItem>
    </MpForm>
  );
}
