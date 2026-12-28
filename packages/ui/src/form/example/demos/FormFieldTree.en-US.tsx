import { useState, type CSSProperties } from "react";
import { enUS } from "@maple-design/ui-react/locale";
import type { CascaderOption, CascaderModel } from "@maple-design/ui-react/cascader";

type EditMode = "direct" | "popup";
const presentations = [
  { value: "direct", label: "Direct editing" },
  { value: "popup", label: "Popup editing" },
];

const regions: CascaderOption[] = [
  {
    value: "east",
    label: "East China",
    children: [
      { value: "shanghai", label: "Shanghai" },
      {
        value: "zhejiang",
        label: "Zhejiang",
        children: [
          { value: "hangzhou", label: "Hangzhou" },
          { value: "ningbo", label: "Ningbo" },
        ],
      },
    ],
  },
  {
    value: "north",
    label: "North China",
    children: [
      { value: "beijing", label: "Beijing" },
      { value: "tianjin", label: "Tianjin (unavailable)", disabled: true },
    ],
  },
  { value: "south", label: "South China (unavailable)", disabled: true },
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
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section aria-label="Hierarchical fields" style={{ display: "grid", gap: 16 }}>
        <MpForm.Item layout="vertical" label="Field presentation">
          <MpRadioGroup aria-label="Field presentation" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "popup") setEditMode(mode);
            }}/>
        </MpForm.Item>
        <MpForm model={model} editMode={editMode}>
          <MpForm.Item field="region" label="Select one region">
            <MpCascader options={regions} filterable value={model.region}
              onValueChange={region => setModel(previous => ({ ...previous, region }))}/>
          </MpForm.Item>
          <MpForm.Item field="regions" label="Select multiple regions">
            <MpCascader options={regions} multiple filterable value={model.regions}
              onValueChange={regions => setModel(previous => ({ ...previous, regions }))}/>
          </MpForm.Item>
          <MpForm.Item field="tree" label="Select one region path">
            <MpCascader options={regions} pathMode filterable value={model.tree}
              onValueChange={tree => setModel(previous => ({ ...previous, tree }))}/>
          </MpForm.Item>
          <MpForm.Item field="trees" label="Select multiple region paths">
            <MpCascader options={regions} pathMode multiple filterable value={model.trees}
              onValueChange={trees => setModel(previous => ({ ...previous, trees }))}/>
          </MpForm.Item>
        </MpForm>
        <pre aria-label="Current model" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
      </section>
    </MpLocaleProvider>
  );
}
