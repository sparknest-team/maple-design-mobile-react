import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<TimeRangeModelValue>(["09:30:00", "10:30:00"]);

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
      <MpSpace size={8}>
        <MpSwitch value={editable} onValueChange={next => setEditable(next === true)} aria-label="允许编辑" />
        <span>允许编辑 / 搜索</span>
      </MpSpace>
      <MpTimeRange
        value={value}
        onValueChange={setValue}
        editMode="direct"
        openTriggerTarget={target}
        inputEditable={editable}
      />
      <p style={{ margin: 0 }}>关闭编辑后，可以复制已有文本；仅图标模式下编辑不会展开。</p>
    </MpSpace>
  );
}
