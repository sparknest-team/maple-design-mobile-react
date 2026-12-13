import { useState } from "react";

type WidthStrategy = "auto" | "columns" | "fixed";

const choices = [
  { label: "自动测量", value: "auto" },
  { label: "响应式栅格", value: "columns" },
  { label: "固定宽度", value: "fixed" },
];

export default function FormLabelWidths() {
  const [mode, setMode] = useState<WidthStrategy>("auto");
  const [showExtra, setShowExtra] = useState(true);
  const [customLabel, setCustomLabel] = useState("");
  const [model, setModel] = useState({ name: "", department: "", contact: "" });

  return (
    <div style={{ display: "grid", gap: 12, minWidth: 0, maxWidth: "100%" }}>
      <MpRadioGroup
        value={mode}
        options={choices}
        aria-label="标签宽度方案"
        editMode="direct"
        onValueChange={(v) => {
          if (v === "auto" || v === "columns" || v === "fixed") setMode(v);
        }}
      />
      <p style={{ margin: 0, overflowWrap: "anywhere" }}>
        切换标签宽度方案，输入数据保持不变。栅格在 576px 以下上下排列；固定标签为 6rem，联系方式一项覆盖为 8rem。
      </p>
      <MpCheckbox checked={showExtra} editMode="direct" onValueChange={(v) => setShowExtra(v === true)}>
        显示额外字段
      </MpCheckbox>
      <MpFormItem layout="vertical" label="修改最长标签">
        <MpInput
          value={customLabel}
          editMode="direct"
          placeholder="联系方式"
          onValueChange={(v) => setCustomLabel(v ?? "")}
        />
      </MpFormItem>
      <MpForm
        model={model}
        layout="horizontal"
        labelAlign="start"
        autoLabelWidth={mode === "auto"}
        labelColFlex={mode === "fixed" ? "6rem" : undefined}
        labelColProps={mode === "columns" ? { span: 6, xs: 24, sm: 6 } : undefined}
        wrapperColProps={mode === "columns" ? { span: 18, xs: 24, sm: 18 } : undefined}
      >
        <MpFormItem field="name" label="姓名">
          <MpInput
            value={model.name}
            onValueChange={(v) => setModel((prev) => ({ ...prev, name: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem field="department" label="部门">
          <MpInput
            value={model.department}
            onValueChange={(v) => setModel((prev) => ({ ...prev, department: v ?? "" }))}
          />
        </MpFormItem>
        {showExtra && (
          <MpFormItem
            field="contact"
            label={customLabel || "联系方式"}
            labelColFlex={mode === "fixed" ? "8rem" : undefined}
          >
            <MpInput
              value={model.contact}
              onValueChange={(v) => setModel((prev) => ({ ...prev, contact: v ?? "" }))}
            />
          </MpFormItem>
        )}
      </MpForm>
      <p role="status" style={{ margin: 0, overflowWrap: "anywhere" }}>
        当前数据: {JSON.stringify(model)}
      </p>
    </div>
  );
}
