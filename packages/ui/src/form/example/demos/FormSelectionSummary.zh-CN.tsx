import { useState } from "react";
import type { CascaderModel } from "@maple-design/ui-react/cascader";

const options = [
  { value: "a", label: "Alpha" },
  { value: "b", label: "Beta" },
];

export default function FormSelectionSummary() {
  const [values, setValues] = useState<{
    inlineSelect: string[];
    popupSelect: string[];
    inlineCascader: CascaderModel | null | undefined;
    popupCascader: CascaderModel | null | undefined;
  }>({
    inlineSelect: ["a"],
    popupSelect: ["a"],
    inlineCascader: ["a"],
    popupCascader: ["a"],
  });

  const toStrings = (v: unknown) => (Array.isArray(v) ? v.map(String) : []);

  return (
    <div>
      <p>direct 下拉只显示选项，已选标签与清空留在输入框；popup 编辑面板保留已选与清空，确认后提交。</p>
      <MpForm model={values}>
        <MpFormItem label="选择器 · 内联" field="inlineSelect">
          <MpSelect
            value={values.inlineSelect}
            editMode="direct"
            multiple
            clearable
            options={options}
            aria-label="选择器内联已选项示例"
            onValueChange={(v) => setValues((prev) => ({ ...prev, inlineSelect: toStrings(v) }))}
          />
        </MpFormItem>
        <MpFormItem label="选择器 · 弹层" field="popupSelect">
          <MpSelect
            value={values.popupSelect}
            editMode="popup"
            multiple
            clearable
            options={options}
            aria-label="选择器弹层已选项示例"
            onValueChange={(v) => setValues((prev) => ({ ...prev, popupSelect: toStrings(v) }))}
          />
        </MpFormItem>
        <MpFormItem label="级联选择器 · 内联" field="inlineCascader">
          <MpCascader
            value={values.inlineCascader}
            editMode="direct"
            multiple
            clearable
            options={options}
            aria-label="级联选择器内联已选项示例"
            onValueChange={(v) => setValues((prev) => ({ ...prev, inlineCascader: v }))}
          />
        </MpFormItem>
        <MpFormItem label="级联选择器 · 弹层" field="popupCascader">
          <MpCascader
            value={values.popupCascader}
            editMode="popup"
            multiple
            clearable
            options={options}
            aria-label="级联选择器弹层已选项示例"
            onValueChange={(v) => setValues((prev) => ({ ...prev, popupCascader: v }))}
          />
        </MpFormItem>
      </MpForm>
    </div>
  );
}
