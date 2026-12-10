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
      <p>
        Inline menus contain options only. The field owns tags and clearing. Popup editors retain the selected-items summary and clear action.
      </p>
      <MpForm model={values}>
        <MpFormItem label="Select · inline" field="inlineSelect">
          <MpSelect
            value={values.inlineSelect}
            editMode="direct"
            multiple
            clearable
            options={options}
            aria-label="Select inline summary demo"
            onValueChange={(v) => setValues((prev) => ({ ...prev, inlineSelect: toStrings(v) }))}
          />
        </MpFormItem>
        <MpFormItem label="Select · popup" field="popupSelect">
          <MpSelect
            value={values.popupSelect}
            editMode="popup"
            multiple
            clearable
            options={options}
            aria-label="Select popup summary demo"
            onValueChange={(v) => setValues((prev) => ({ ...prev, popupSelect: toStrings(v) }))}
          />
        </MpFormItem>
        <MpFormItem label="Cascader · inline" field="inlineCascader">
          <MpCascader
            value={values.inlineCascader}
            editMode="direct"
            multiple
            clearable
            options={options}
            aria-label="Cascader inline summary demo"
            onValueChange={(v) => setValues((prev) => ({ ...prev, inlineCascader: v }))}
          />
        </MpFormItem>
        <MpFormItem label="Cascader · popup" field="popupCascader">
          <MpCascader
            value={values.popupCascader}
            editMode="popup"
            multiple
            clearable
            options={options}
            aria-label="Cascader popup summary demo"
            onValueChange={(v) => setValues((prev) => ({ ...prev, popupCascader: v }))}
          />
        </MpFormItem>
      </MpForm>
    </div>
  );
}
