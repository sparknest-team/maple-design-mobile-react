import { useState, type CSSProperties } from "react";
import { zhCN } from "@maple-design/ui-react/locale";
import type { RadioValue } from "@maple-design/ui-react/radio";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

type EditMode = "direct" | "popup";
const presentations = [
  { value: "direct", label: "直接编辑" },
  { value: "popup", label: "弹层编辑" },
];

const teams = [
  { value: "dev", label: "研发" },
  { value: "design", label: "设计" },
  { value: "ops", label: "运营" },
];

type Model = {
  enabled: boolean;
  agreed: boolean;
  teams: CheckboxValue[];
  role: RadioValue | null;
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

export default function FormFieldChoice() {
  const [editMode, setEditMode] = useState<EditMode>("popup");
  const [model, setModel] = useState<Model>({ enabled: true, agreed: true, teams: ["dev", "design"], role: "dev" });

  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section aria-label="布尔与选择字段" style={{ display: "grid", gap: 16 }}>
        <MpForm.Item layout="vertical" label="字段展示方式">
          <MpRadioGroup aria-label="字段展示方式" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "popup") setEditMode(mode);
            }}/>
        </MpForm.Item>
        <MpForm model={model} editMode={editMode}>
          <MpForm.Item field="enabled" label="启用">
            <MpSwitch value={model.enabled} onValueChange={enabled => setModel(previous => ({ ...previous, enabled: enabled === true }))}/>
          </MpForm.Item>
          <MpForm.Item field="agreed" label="确认状态">
            <MpCheckbox checked={model.agreed} onValueChange={agreed => setModel(previous => ({ ...previous, agreed: agreed === true }))}>已阅读说明</MpCheckbox>
          </MpForm.Item>
          <MpForm.Item field="teams" label="协作部门">
            <MpCheckboxGroup options={teams} value={model.teams}
              onValueChange={value => setModel(previous => ({ ...previous, teams: value ?? [] }))}/>
          </MpForm.Item>
          <MpForm.Item field="role" label="所属部门">
            <MpRadioGroup options={teams} value={model.role} onValueChange={role => setModel(previous => ({ ...previous, role }))}/>
          </MpForm.Item>
        </MpForm>
        <pre aria-label="当前模型" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
      </section>
    </MpLocaleProvider>
  );
}
