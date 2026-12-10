import { useState } from "react";

export default function FormCompactAccount() {
  const [compact, setCompact] = useState(false);
  const [model, setModel] = useState({ account: "" });

  return (
    <MpSpace direction="column" align="stretch">
      <MpCheckbox checked={compact} editMode="direct" onValueChange={(v) => setCompact(v === true)}>
        Compact layout
      </MpCheckbox>
      <MpForm model={model}>
        <MpFormItem label="Account" layout={compact ? "vertical" : "horizontal"} hideLabel={compact}>
          <MpFormItem field="account" noStyle>
            <MpInput
              value={model.account}
              aria-label="Account"
              onValueChange={(v) => setModel({ account: v ?? "" })}
            />
          </MpFormItem>
        </MpFormItem>
      </MpForm>
    </MpSpace>
  );
}
