import { useState } from "react";

export default function SelectOpenTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState("a");
  return (
    <MpSpace direction="column" align="stretch">
      <MpRadioGroup
        value={target}
        onValueChange={(next) => setTarget(next === "field" ? "field" : "icon")}
        options={[
          { label: "整个字段", value: "field" },
          { label: "仅右侧图标", value: "icon" },
        ]}
      />
      <label>
        <MpSwitch
          value={editable}
          onValueChange={(next) => setEditable(next === true)}
        />{" "}
        允许编辑 / 搜索
      </label>
      <MpFormItem layout="vertical" hideLabel>
        <MpSelect
          value={value}
          onValueChange={(next) =>
            setValue(typeof next === "string" ? next : "")
          }
          editMode="direct"
          openTriggerTarget={target}
          filterable={editable}
          options={[
            { value: "a", label: "Alpha" },
            { value: "b", label: "Beta" },
          ]}
          aria-label="触发范围示例"
        />
      </MpFormItem>
      <p>关闭编辑后，可以复制已有文本；仅图标模式下编辑不会展开。</p>
    </MpSpace>
  );
}
