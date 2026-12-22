import { useState } from "react";

const actions = [
  { value: "copy", label: "复制链接" },
  { value: "archive", label: "归档" },
];

export default function ChooseMenuTrigger() {
  const [trigger, setTrigger] = useState<"click" | "hover" | "focus">("click");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="触发方式"
        value={trigger}
        options={[
          { label: "点击", value: "click" },
          { label: "悬停", value: "hover" },
          { label: "聚焦", value: "focus" },
        ]}
        onValueChange={next => {
          if (next === "click" || next === "hover" || next === "focus") setTrigger(next);
        }}
      />
      <MpMenu key={trigger} trigger={trigger} options={actions}>
        <MpButton>文件操作</MpButton>
      </MpMenu>
    </div>
  );
}
