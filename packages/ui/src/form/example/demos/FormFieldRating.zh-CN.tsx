import { useState, type CSSProperties } from "react";
import { zhCN } from "@maple-design/ui-react/locale";
import type { SliderModelValue } from "@maple-design/ui-react/slider";

type EditMode = "direct" | "popup";
const presentations = [
  { value: "direct", label: "直接编辑" },
  { value: "popup", label: "弹层编辑" },
];

type Model = { progress: SliderModelValue; score: number | null };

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

export default function FormFieldRating() {
  const [editMode, setEditMode] = useState<EditMode>("popup");
  const [model, setModel] = useState<Model>({ progress: 40, score: 4 });

  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section aria-label="进度和评分" style={{ display: "grid", gap: 16 }}>
        <MpForm.Item layout="vertical" label="字段展示方式">
          <MpRadioGroup aria-label="字段展示方式" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "popup") setEditMode(mode);
            }}/>
        </MpForm.Item>
        <MpForm model={model} editMode={editMode}>
          <MpForm.Item field="progress" label="进度">
            <MpSlider value={model.progress} onValueChange={progress => setModel(previous => ({ ...previous, progress }))}/>
          </MpForm.Item>
          <MpForm.Item field="score" label="评分">
            <MpRate value={model.score} onValueChange={score => setModel(previous => ({ ...previous, score }))}/>
          </MpForm.Item>
        </MpForm>
        <pre aria-label="当前模型" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
      </section>
    </MpLocaleProvider>
  );
}
