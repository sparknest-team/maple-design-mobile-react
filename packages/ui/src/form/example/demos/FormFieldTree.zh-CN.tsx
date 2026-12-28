import { useState, type CSSProperties } from "react";
import { zhCN } from "@maple-design/ui-react/locale";
import type { CascaderOption, CascaderModel } from "@maple-design/ui-react/cascader";

type EditMode = "direct" | "popup";
const presentations = [
  { value: "direct", label: "直接编辑" },
  { value: "popup", label: "弹层编辑" },
];

const regions: CascaderOption[] = [
  {
    value: "east",
    label: "华东",
    children: [
      { value: "shanghai", label: "上海" },
      {
        value: "zhejiang",
        label: "浙江",
        children: [
          { value: "hangzhou", label: "杭州" },
          { value: "ningbo", label: "宁波" },
        ],
      },
    ],
  },
  {
    value: "north",
    label: "华北",
    children: [
      { value: "beijing", label: "北京" },
      { value: "tianjin", label: "天津（不可用）", disabled: true },
    ],
  },
  { value: "south", label: "华南（不可用）", disabled: true },
];

type Model = {
  region: CascaderModel | null | undefined;
  regions: CascaderModel | null | undefined;
  tree: CascaderModel | null | undefined;
  trees: CascaderModel | null | undefined;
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

export default function FormFieldTree() {
  const [editMode, setEditMode] = useState<EditMode>("popup");
  const [model, setModel] = useState<Model>({ region: "shanghai", regions: ["shanghai", "hangzhou"],
    tree: ["east", "shanghai"], trees: [["east", "shanghai"], ["east", "zhejiang", "hangzhou"]] });

  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section aria-label="级联与树形字段" style={{ display: "grid", gap: 16 }}>
        <MpForm.Item layout="vertical" label="字段展示方式">
          <MpRadioGroup aria-label="字段展示方式" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "popup") setEditMode(mode);
            }}/>
        </MpForm.Item>
        <MpForm model={model} editMode={editMode}>
          <MpForm.Item field="region" label="地区单选">
            <MpCascader options={regions} filterable value={model.region}
              onValueChange={region => setModel(previous => ({ ...previous, region }))}/>
          </MpForm.Item>
          <MpForm.Item field="regions" label="地区多选">
            <MpCascader options={regions} multiple filterable value={model.regions}
              onValueChange={regions => setModel(previous => ({ ...previous, regions }))}/>
          </MpForm.Item>
          <MpForm.Item field="tree" label="地区路径单选">
            <MpCascader options={regions} pathMode filterable value={model.tree}
              onValueChange={tree => setModel(previous => ({ ...previous, tree }))}/>
          </MpForm.Item>
          <MpForm.Item field="trees" label="地区路径多选">
            <MpCascader options={regions} pathMode multiple filterable value={model.trees}
              onValueChange={trees => setModel(previous => ({ ...previous, trees }))}/>
          </MpForm.Item>
        </MpForm>
        <pre aria-label="当前模型" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
      </section>
    </MpLocaleProvider>
  );
}
