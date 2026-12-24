import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<TimeModelValue>("09:30:00");

  return (
    <MpSpace direction="column" size={12}>
      <MpRadioGroup
        value={target}
        onValueChange={next => setTarget(next === "field" ? "field" : "icon")}
        aria-label="面板打开区域"
        options={[
          { label: "整个字段", value: "field" },
          { label: "仅右侧图标", value: "icon" },
        ]}
      />
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <MpSwitch value={editable} onValueChange={next => setEditable(next === true)} aria-label="允许编辑" />
        <span>允许编辑 / 搜索</span>
      </label>
      <MpTime value={value} onValueChange={setValue} editMode="direct" openTriggerTarget={target} inputEditable={editable} />
      <p style={{ margin: 0 }}>关闭编辑后，可以复制已有文本；仅图标模式下编辑不会展开。</p>
    </MpSpace>
  );
}
