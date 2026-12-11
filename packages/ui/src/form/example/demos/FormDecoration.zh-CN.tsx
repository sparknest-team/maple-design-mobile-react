import { useId, useState } from "react";

export default function FormDecoration() {
  const demoId = useId();
  const [model, setModel] = useState({ name: "", notes: "" });

  return (
    <MpForm model={model} layout="vertical">
      <MpFormItem
        field="name"
        label="公开名称"
        required
        showColon
        tooltip="名称将展示在个人主页。"
        htmlFor={`${demoId}-name`}
      >
        <MpInput
          id={`${demoId}-name`}
          value={model.name}
          placeholder="输入公开名称"
          onValueChange={(v) => setModel((prev) => ({ ...prev, name: v ?? "" }))}
        />
      </MpFormItem>
      <MpFormItem
        field="notes"
        labelComponent="div"
        contentFlex={false}
        label={<span id={`${demoId}-notes-label`}>备注</span>}
      >
        <div style={{ display: "grid", gap: 8 }}>
          <MpInput
            value={model.notes}
            aria-labelledby={`${demoId}-notes-label`}
            placeholder="支持自定义内容布局"
            onValueChange={(v) => setModel((prev) => ({ ...prev, notes: v ?? "" }))}
          />
          <small>contentFlex=false 后由业务自行布局。</small>
        </div>
      </MpFormItem>
    </MpForm>
  );
}
