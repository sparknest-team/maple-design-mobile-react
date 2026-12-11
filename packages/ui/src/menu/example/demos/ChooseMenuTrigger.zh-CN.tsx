import { useState } from "react";

const actions = [
  { value: "copy", label: "复制链接" },
  { value: "archive", label: "归档" },
];

export default function ChooseMenuTrigger() {
  const [trigger, setTrigger] = useState<"click" | "hover" | "focus">("click");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
      <label>触发方式
        <select value={trigger} onChange={event => setTrigger(event.target.value as typeof trigger)}>
          <option value="click">点击</option>
          <option value="hover">悬停</option>
          <option value="focus">聚焦</option>
        </select>
      </label>
      <MpMenu key={trigger} trigger={trigger} options={actions}>
        <MpButton>文件操作</MpButton>
      </MpMenu>
    </div>
  );
}
