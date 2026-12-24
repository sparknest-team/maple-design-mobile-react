import { useState } from "react";

export default function EmptyMarkers() {
  const [restored, setRestored] = useState<number | null | undefined>(12);
  const [quantity, setQuantity] = useState<number | null | undefined>(-1);
  const model = { quantity };
  return (
    <MpSpace direction="column">
      <p>
        -1 means missing and renders blank; 0 remains a valid number. Clearing
        produces -1.
      </p>
      <MpForm model={model} layout="vertical">
        <MpFormItem field="quantity" label="Quantity">
          <MpInputNumber
            value={model.quantity}
            onValueChange={setQuantity}
            editMode="direct"
            clearable
            emptyValues={[null, undefined, -1]}
            emptyValue={-1}
          />
        </MpFormItem>
      </MpForm>
      <MpSpace wrap>
        <MpButton onClick={() => setQuantity(0)}>Set to 0</MpButton>
        <MpButton onClick={() => setQuantity(-1)}>Set to -1</MpButton>
      </MpSpace>
      <p>
        Current model: <output>{String(model.quantity)}</output>
      </p>
      <p>This field clears to 0 without treating 0 as missing.</p>
      <MpForm layout="vertical">
        <MpFormItem label="Clear restores valid zero">
          <MpInputNumber
            value={restored}
            onValueChange={setRestored}
            editMode="direct"
            clearable
            emptyValue={0}
          />
          <output>{String(restored)}</output>
        </MpFormItem>
      </MpForm>
    </MpSpace>
  );
}
