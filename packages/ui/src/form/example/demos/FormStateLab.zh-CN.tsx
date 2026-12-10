import { useState } from "react";

export default function FormStateLab() {
  const [formData, setFormData] = useState({ email: "" });
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);

  return (
    <MpSpace direction="column" align="stretch" size={16}>
      <MpSpace wrap>
        <MpCheckbox checked={disabled} editMode="direct" onValueChange={(v) => setDisabled(v === true)}>
          disabled
        </MpCheckbox>
        <MpCheckbox checked={readOnly} editMode="direct" onValueChange={(v) => setReadOnly(v === true)}>
          readOnly
        </MpCheckbox>
      </MpSpace>
      <MpForm model={formData} disabled={disabled} readOnly={readOnly}>
        <MpFormItem field="email" label="邮箱" help="用于接收通知" extra="选填">
          <MpInput
            value={formData.email}
            placeholder="请输入"
            onValueChange={(v) => setFormData({ email: v ?? "" })}
          />
        </MpFormItem>
      </MpForm>
    </MpSpace>
  );
}
