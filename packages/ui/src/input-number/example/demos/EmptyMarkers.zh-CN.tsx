import { useState } from "react";

export default function EmptyMarkers() {
  const [restored, setRestored] = useState<number | null | undefined>(12);
  const [quantity, setQuantity] = useState<number | null | undefined>(-1);
  const model = { quantity };
  return (
    <MpSpace direction="column">
      <p>-1 表示未填写，输入框显示空白；0 仍显示为有效数字。清空返回 -1。</p>
      <MpForm model={model} layout="vertical">
        <MpFormItem field="quantity" label="数量">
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
        <MpButton onClick={() => setQuantity(0)}>设为 0</MpButton>
        <MpButton onClick={() => setQuantity(-1)}>设为 -1</MpButton>
      </MpSpace>
      <p>
        当前模型: <output>{String(model.quantity)}</output>
      </p>
      <p>此字段清空后恢复为 0，0 仍是有效值，不会显示为空。</p>
      <MpForm layout="vertical">
        <MpFormItem label="清空恢复有效的 0">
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
