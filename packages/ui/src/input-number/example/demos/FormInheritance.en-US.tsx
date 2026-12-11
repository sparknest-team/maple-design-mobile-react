import { useState } from "react";

export default function FormInheritance() {
  const [disabled, setDisabled] = useState(false);
  const [readonly, setReadonly] = useState(false);
  const [quantity, setQuantity] = useState<number | null | undefined>(2);
  const [editable, setEditable] = useState<number | null | undefined>(3);
  const model = { quantity, editable };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <MpCheckbox
        checked={disabled}
        onValueChange={(next) => setDisabled(next === true)}
      >
        Disable form
      </MpCheckbox>
      <MpCheckbox
        checked={readonly}
        onValueChange={(next) => setReadonly(next === true)}
      >
        Read-only form
      </MpCheckbox>
      <MpForm model={model} disabled={disabled} readOnly={readonly} size="lg">
        <MpFormItem field="quantity" label="Inherited state">
          <MpInputNumber
            value={model.quantity}
            onValueChange={setQuantity}
            clearable
          />
        </MpFormItem>
        <MpFormItem field="editable" label="Explicit override">
          <MpInputNumber
            value={model.editable}
            onValueChange={setEditable}
            disabled={false}
            readOnly={false}
            size="sm"
          />
        </MpFormItem>
      </MpForm>
    </div>
  );
}
