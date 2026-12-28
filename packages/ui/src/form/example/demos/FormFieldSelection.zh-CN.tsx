import { useState, type CSSProperties } from "react";
import { zhCN } from "@maple-design/ui-react/locale";
import type { SelectOption } from "@maple-design/ui-react/select";
import type { AutoCompleteEntry } from "@maple-design/ui-react/auto-complete";

type EditMode = "direct" | "popup";
const presentations = [
  { value: "direct", label: "直接编辑" },
  { value: "popup", label: "弹层编辑" },
];

const devices: SelectOption[] = [
  { isGroup: true, label: "常用设备", options: [
    { value: "laptop", label: "笔记本电脑" },
    { value: "phone", label: "手机" },
    { value: "tablet", label: "平板电脑" },
  ] },
  { isGroup: true, label: "其他设备", options: [
    { value: "desktop", label: "台式工作站" },
    { value: "watch", label: "智能手表（不可用）", disabled: true },
  ] },
];

const suggestions: AutoCompleteEntry[] = [
  { isGroup: true, label: "研发团队", options: [
    { value: "研发" },
    { value: "研发平台" },
    { value: "研发基础设施" },
  ] },
  { isGroup: true, label: "协作团队", options: [
    { value: "设计" },
    { value: "运营" },
    { value: "归档团队", disabled: true },
  ] },
];

const people = [
  { value: "lin", label: "林晓 · 研发" },
  { value: "chen", label: "陈晨 · 设计" },
  { value: "zhou", label: "周宁 · 运营" },
];

type Model = {
  device: string;
  devices: string[];
  keyword: string | null;
  person: string;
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

export default function FormFieldSelection() {
  const [editMode, setEditMode] = useState<EditMode>("popup");
  const [model, setModel] = useState<Model>({ device: "laptop", devices: ["laptop", "phone"], keyword: "研发", person: "lin" });

  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section aria-label="选择和自动补全" style={{ display: "grid", gap: 16 }}>
        <MpForm.Item layout="vertical" label="字段展示方式">
          <MpRadioGroup aria-label="字段展示方式" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "popup") setEditMode(mode);
            }}/>
        </MpForm.Item>
        <MpForm model={model} editMode={editMode}>
          <MpForm.Item field="device" label="设备单选">
            <MpSelect options={devices} filterable value={model.device}
              onValueChange={device => setModel(previous => ({ ...previous, device: typeof device === "string" ? device : "" }))}/>
          </MpForm.Item>
          <MpForm.Item field="devices" label="设备多选">
            <MpSelect options={devices} multiple filterable limit={3} value={model.devices}
              onValueChange={devices => setModel(previous => ({ ...previous, devices: Array.isArray(devices) ? devices.filter(item => typeof item === "string") : [] }))}/>
          </MpForm.Item>
          <MpForm.Item field="keyword" label="自动补全">
            <MpAutoComplete options={suggestions} clearable placeholder="输入或选择一个团队"
              value={model.keyword} onValueChange={keyword => setModel(previous => ({ ...previous, keyword }))}/>
          </MpForm.Item>
          <MpForm.Item field="person" label="人员">
            <MpSelect options={people} clearable showExtraOptions={false} filterable placeholder="搜索人员"
              value={model.person} onValueChange={person => setModel(previous => ({ ...previous, person: typeof person === "string" ? person : "" }))}/>
          </MpForm.Item>
        </MpForm>
        <pre aria-label="当前模型" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
      </section>
    </MpLocaleProvider>
  );
}
