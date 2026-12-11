import { useState } from "react";
import type { CascaderModel } from "@maple-design/ui-react/cascader";

const options = [{ value: "a", label: "Alpha" }, { value: "b", label: "Beta" }];

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<CascaderModel | null | undefined>("a");
  return (
    <MpSpace direction="column">
      <MpRadioGroup value={target} onValueChange={next => setTarget(next === "field" ? "field" : "icon")}
        options={[{ label: "整个字段", value: "field" }, { label: "仅右侧图标", value: "icon" }]} />
      <label><MpSwitch value={editable} onValueChange={next => setEditable(next === true)} /> 允许编辑 / 搜索</label>
      <MpCascader editMode="direct" openTriggerTarget={target} filterable={editable}
        options={options} value={value} onValueChange={setValue} />
      <p>关闭编辑后，可以复制已有文本；仅图标模式下编辑不会展开。</p>
    </MpSpace>
  );
}
