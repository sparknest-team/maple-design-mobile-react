import { useState } from "react";

export default function FormCompactAccount() {
  const [compact, setCompact] = useState(false);
  const [model, setModel] = useState({ account: "" });

  return (
    <MpSpace direction="column" align="stretch">
      <MpCheckbox checked={compact} editMode="direct" onValueChange={(v) => setCompact(v === true)}>
        紧凑布局
      </MpCheckbox>
      <MpForm model={model}>
        <MpFormItem label="账户" layout={compact ? "vertical" : "horizontal"} hideLabel={compact}>
          <MpFormItem field="account" noStyle>
            <MpInput
              value={model.account}
              aria-label="账户"
              onValueChange={(v) => setModel({ account: v ?? "" })}
            />
          </MpFormItem>
        </MpFormItem>
      </MpForm>
    </MpSpace>
  );
}
