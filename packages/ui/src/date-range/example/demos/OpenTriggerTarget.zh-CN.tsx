import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<CalendarSelection>(["2026-10-27", "2026-10-28"]);

  return (
    <MpSpace direction="column" style={{ width: "100%", minWidth: 0 }}>
      <MpRadioGroup
        aria-label="面板打开区域"
        value={target}
        onValueChange={(next) => setTarget(next === "field" ? "field" : "icon")}
        options={[
          { label: "整个字段", value: "field" },
          { label: "仅右侧图标", value: "icon" },
        ]}
      />
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <MpSwitch
          editMode="direct"
          aria-label="允许编辑 / 搜索"
          value={editable}
          onValueChange={(next) => setEditable(next === true)}
        />
        <span>允许编辑 / 搜索</span>
      </label>
      <MpDateRange
        aria-label="选择日期范围"
        value={value}
        onValueChange={setValue}
        editMode="direct"
        openTriggerTarget={target}
        inputEditable={editable}
      />
      <p style={{ overflowWrap: "anywhere" }}>关闭编辑后，可以复制已有文本；仅图标模式下编辑不会展开。</p>
    </MpSpace>
  );
}
