import { useState, type CSSProperties } from "react";

type EditMode = "direct" | "popup";
type Layout = "vertical" | "horizontal" | "inline";

const modeOptions = (["direct", "popup"] as const).map((value) => ({ label: value, value }));
const layoutOptions = (["vertical", "horizontal", "inline"] as const).map((value) => ({ label: value, value }));

const options = [
  { value: 1, label: "研发设备" },
  { value: 2, label: "设计设备" },
  { value: 3, label: "运营设备" },
];

const outputStyle: CSSProperties = {
  boxSizing: "border-box",
  width: "100%",
  margin: 0,
  padding: 12,
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  borderRadius: 6,
  background: "var(--mp-sys-color-surface-muted)",
  color: "var(--mp-sys-color-content-secondary)",
  fontSize: 12,
  lineHeight: 1.6,
};

export default function FormFieldPresentation() {
  const [editMode, setEditMode] = useState<EditMode>("popup");
  const [readPretty, setReadPretty] = useState(false);
  const [layout, setLayout] = useState<Layout>("horizontal");
  const [form, setForm] = useState({
    name: "默认确认后保存",
    deviceIds: [2],
    note: "此项始终直接编辑",
    summary: "只读展示",
  });
  const [status, setStatus] = useState("");

  const presentationHint = readPretty
    ? "只展示已保存的值；下方“单项覆盖 direct”通过 readPretty=false 保持可编辑。"
    : editMode === "direct"
      ? "直接编辑，即时更新下方模型；选择设备无需额外确认。"
      : "按展示方式进入编辑；确认才更新下方模型，取消不保存本次修改。";

  return (
    <MpSpace direction="column" align="stretch" size={16}>
      <MpFormItem layout="vertical" size="sm" label="Form 展示方式">
        <MpRadioGroup
          value={editMode}
          aria-label="Form 展示方式"
          options={modeOptions}
          variant="enclosed"
          size="sm"
          editMode="direct"
          onValueChange={(v) => {
            if (v === "direct" || v === "popup") setEditMode(v);
          }}
        />
      </MpFormItem>
      <MpFormItem layout="vertical" size="sm" label="layout">
        <MpRadioGroup
          value={layout}
          aria-label="layout"
          options={layoutOptions}
          variant="enclosed"
          size="sm"
          editMode="direct"
          onValueChange={(v) => {
            if (v === "vertical" || v === "horizontal" || v === "inline") setLayout(v);
          }}
        />
      </MpFormItem>
      <MpSpace wrap>
        <MpCheckbox checked={readPretty} editMode="direct" onValueChange={(v) => setReadPretty(v === true)}>
          纯阅读 readPretty
        </MpCheckbox>
      </MpSpace>
      <p style={{ margin: 0 }}>
        {presentationHint}
        <br />
        前两项继承 Form 展示方式，后两项演示字段局部覆盖。
      </p>
      <MpForm
        layout={layout}
        model={form}
        editMode={editMode}
        readPretty={readPretty}
        onSubmitSuccess={() => setStatus("表单已提交")}
        onSubmitFailed={() => setStatus("请完成当前编辑或修正校验错误")}
      >
        <MpFormItem field="name" label="名称" rules={[(value) => Boolean(value) || "名称不能为空"]}>
          <MpInput
            value={form.name}
            placeholder="请输入名称"
            clearable
            onValueChange={(v) => setForm((prev) => ({ ...prev, name: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem
          field="deviceIds"
          label="设备"
          rules={[(value) => (Array.isArray(value) && value.length > 0) || "请选择设备"]}
        >
          <MpSelect
            value={form.deviceIds}
            options={options}
            multiple
            filterable
            limit={3}
            placeholder="搜索设备"
            onValueChange={(v) =>
              setForm((prev) => ({
                ...prev,
                deviceIds: Array.isArray(v) ? v.filter((item): item is number => typeof item === "number") : [],
              }))
            }
          />
        </MpFormItem>
        <MpFormItem field="note" label="单项覆盖 direct" editMode="direct" readPretty={false}>
          <MpInput
            value={form.note}
            onValueChange={(v) => setForm((prev) => ({ ...prev, note: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem field="summary" label="固定 readPretty" readPretty>
          <MpInput
            value={form.summary}
            onValueChange={(v) => setForm((prev) => ({ ...prev, summary: v ?? "" }))}
          />
        </MpFormItem>
        <MpButton htmlType="submit">提交表单</MpButton>
      </MpForm>
      <pre style={outputStyle} role="status">
        当前模型：{JSON.stringify(form)}
      </pre>
      {status && <p role="status">{status}</p>}
    </MpSpace>
  );
}
