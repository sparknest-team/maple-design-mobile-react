import { useState } from "react";

type Layout = "vertical" | "horizontal" | "inline";
type EditMode = "direct" | "popup";
type ContentAlign = "start" | "center" | "end";

const layoutOptions = (["vertical", "horizontal", "inline"] as const).map((value) => ({ label: value, value }));
const itemLayoutOptions = [{ label: "继承表单", value: "inherit" }, ...layoutOptions];
const modeOptions = [
  { label: "直接编辑", value: "direct" },
  { label: "弹窗编辑", value: "popup" },
];
const contentAlignOptions = (["start", "center", "end"] as const).map((value) => ({
  label: value,
  value,
}));

const description: Record<Layout, string> = {
  vertical: "标签在上、控件在下，每个字段单独一行。",
  horizontal: "标签在左、控件在右，每个字段单独一行。",
  inline: "字段依次横向排列，空间不足时换行。",
};

const modeDescription = {
  direct: "直接在表单中编辑字段值。",
  popup: "点击字段值进入弹层，确认后保存。",
  readPretty: "以纯文字展示已保存的值，观察与标签的对齐及长文字换行。",
};

export default function FormLayoutComparison() {
  const [layout, setLayout] = useState<Layout>("vertical");
  const [itemLayout, setItemLayout] = useState<Layout | "inherit">("inherit");
  const [mode, setMode] = useState<EditMode>("direct");
  const [readPretty, setReadPretty] = useState(false);
  const [contentAlign, setContentAlign] = useState<ContentAlign>("start");
  const [model, setModel] = useState({
    name: "林晓",
    department: "产品设计",
    notes: "每周三同步进度，确认后更新本周安排。",
  });

  return (
    <MpSpace direction="column" align="stretch" size={16}>
      <style>{".layout-comparison-form .mp-form-item--inline { width: min(100%, 22rem); margin-inline-end: 0; }"}</style>
      <MpForm layout="vertical" editMode="direct">
        <MpFormItem label="表单布局">
          <MpRadioGroup
            value={layout}
            aria-label="表单布局"
            options={layoutOptions}
            variant="enclosed"
            size="sm"
            onValueChange={(v) => {
              if (v === "vertical" || v === "horizontal" || v === "inline") setLayout(v);
            }}
          />
        </MpFormItem>
        <MpFormItem label="备注单项布局">
          <MpRadioGroup
            value={itemLayout}
            aria-label="备注单项布局"
            options={itemLayoutOptions}
            size="sm"
            onValueChange={(v) => {
              if (v === "inherit" || v === "vertical" || v === "horizontal" || v === "inline") setItemLayout(v);
            }}
          />
        </MpFormItem>
        <MpFormItem label="编辑模式 editMode">
          <MpRadioGroup
            value={mode}
            aria-label="编辑模式 editMode"
            options={modeOptions}
            variant="enclosed"
            size="sm"
            onValueChange={(v) => {
              if (v === "direct" || v === "popup") setMode(v);
            }}
          />
        </MpFormItem>
        <MpFormItem label="内容对齐 contentAlign">
          <MpRadioGroup
            value={contentAlign}
            aria-label="内容对齐 contentAlign"
            options={contentAlignOptions}
            variant="enclosed"
            size="sm"
            onValueChange={(v) => {
              if (v === "start" || v === "center" || v === "end") setContentAlign(v);
            }}
          />
        </MpFormItem>
        <MpFormItem label="纯阅读 readPretty">
          <MpCheckbox checked={readPretty} onValueChange={(v) => setReadPretty(v === true)}>
            readPretty
          </MpCheckbox>
        </MpFormItem>
      </MpForm>
      <p style={{ margin: 0, overflowWrap: "anywhere" }}>
        组合切换表单布局与 direct / popup 编辑方式，并独立开关 readPretty；通过 contentAlign 切换内容起点、居中、终点对齐；备注还可单独设置布局。
        <br />
        {description[layout]}
        <br />
        {modeDescription[readPretty ? "readPretty" : mode]}
      </p>
      <MpForm
        className="layout-comparison-form"
        model={model}
        layout={layout}
        contentAlign={contentAlign}
        editMode={mode}
        readPretty={readPretty}
        labelAlign="start"
        labelColFlex="6rem"
      >
        <MpFormItem field="name" label="姓名" required>
          <MpInput
            value={model.name}
            placeholder="请输入"
            onValueChange={(v) => setModel((prev) => ({ ...prev, name: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem field="department" label="部门">
          <MpInput
            value={model.department}
            placeholder="请输入"
            onValueChange={(v) => setModel((prev) => ({ ...prev, department: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem
          field="notes"
          label="备注"
          layout={itemLayout === "inherit" ? undefined : itemLayout}
          help="切换布局后，帮助文字仍显示在控件下方。"
        >
          <MpInput
            value={model.notes}
            placeholder="请输入"
            onValueChange={(v) => setModel((prev) => ({ ...prev, notes: v ?? "" }))}
          />
        </MpFormItem>
      </MpForm>
      <p role="status" style={{ margin: 0, overflowWrap: "anywhere" }}>
        当前数据：{JSON.stringify(model)}
      </p>
    </MpSpace>
  );
}
