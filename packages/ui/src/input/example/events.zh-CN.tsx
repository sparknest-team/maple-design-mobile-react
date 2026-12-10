import { useState } from "react";
export default function InputEvents() {
  const [value, setValue] = useState<string | null>("可编辑内容");
  const [events, setEvents] = useState<string[]>([]);
  const record = (name: string) =>
    setEvents((items) => [...items.slice(-7), name]);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <MpInput
        value={value}
        onInput={() => record("input")}
        onValueChange={(next) => {
          setValue(next);
          record("onValueChange");
        }}
        onClear={() => record("clear")}
        onCommit={() => record("onCommit")}
        clearable
        placeholder="输入后尝试清空"
      />
      <p style={{ margin: 0 }}>输入文字并清空，观察输入、值更新和提交事件。</p>
      <output>{events.join(" → ") || "等待交互"}</output>
    </div>
  );
}
