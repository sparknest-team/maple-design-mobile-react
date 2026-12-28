import { useState, type CSSProperties } from "react";
import { zhCN } from "@maple-design/ui-react/locale";
import type { InputNumberValue } from "@maple-design/ui-react/input-number";

type EditMode = "direct" | "popup";
const presentations = [
  { value: "direct", label: "直接编辑" },
  { value: "popup", label: "弹层编辑" },
];

type Model = {
  name: string | null;
  notes: string | null;
  count: InputNumberValue;
  code: string | null;
};

const outputStyle: CSSProperties = {
  boxSizing: "border-box",
  width: "100%",
  maxHeight: 240,
  margin: 0,
  padding: 12,
  overflow: "auto",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  borderRadius: 6,
  background: "var(--mp-sys-color-surface-muted)",
  color: "var(--mp-sys-color-content-secondary)",
  fontSize: 12,
  lineHeight: 1.6,
};

export default function FormFieldText() {
  const [editMode, setEditMode] = useState<EditMode>("popup");
  const [model, setModel] = useState<Model>({ name: "配送申请",
    notes: "请在工作时间送达。", count: 3, code: "123456" });

  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section aria-label="文本和数值字段" style={{ display: "grid", gap: 16 }}>
        <MpForm.Item layout="vertical" label="字段展示方式">
          <MpRadioGroup aria-label="字段展示方式" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "popup") setEditMode(mode);
            }}/>
        </MpForm.Item>
        <MpForm model={model} editMode={editMode}>
          <MpForm.Item field="name" label="单行文本">
            <MpInput value={model.name} onValueChange={name => setModel(previous => ({ ...previous, name }))}/>
          </MpForm.Item>
          <MpForm.Item field="notes" label="多行文本">
            <MpTextarea value={model.notes} onValueChange={notes => setModel(previous => ({ ...previous, notes }))}/>
          </MpForm.Item>
          <MpForm.Item field="count" label="数量">
            <MpInputNumber min={0} max={100} value={model.count}
              onValueChange={count => setModel(previous => ({ ...previous, count }))}/>
          </MpForm.Item>
          <MpForm.Item field="code" label="验证码">
            <MpVerificationCode aria-label="六位验证码" length={6} value={model.code}
              onValueChange={code => setModel(previous => ({ ...previous, code }))}/>
          </MpForm.Item>
        </MpForm>
        <pre aria-label="当前模型" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
      </section>
    </MpLocaleProvider>
  );
}
