import { useState } from "react";
export default function TextareaEventLog() {
  const [value, setValue] = useState<string | null>("可编辑内容"),
    [events, setEvents] = useState<string[]>([]);
  const record = (name: string) =>
    setEvents((items) => [...items.slice(-7), name]);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <MpTextarea
        value={value}
        onValueChange={(next) => {
          setValue(next);
          record("onValueChange");
        }}
        clearable
        placeholder="工作备注"
        autoSize={{ minRows: 2, maxRows: 5 }}
        maxLength={100}
        showWordLimit
        onClear={() => record("clear")}
        onInput={() => record("input")}
        onCommit={() => record("onCommit")}
      />
      <MpTextarea
        line={false}
        placeholder="无边框输入"
        focusColor="#137547"
        rows={2}
      />
      <p style={{ margin: 0 }}>
        Enter 保持换行；失焦提交变更；清空后可查看事件顺序。
      </p>
      <output>{events.join(" → ") || "等待操作"}</output>
    </div>
  );
}
