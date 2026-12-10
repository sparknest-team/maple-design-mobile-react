import { useState } from "react";
type Model = number | null | undefined;
export default function ControlledEvents() {
  const [value, setValue] = useState<Model>(1);
  const [logs, setLogs] = useState<string[]>([]);
  function log(name: string, next?: Model) {
    setLogs((items) =>
      [name + ": " + String(next ?? "空值"), ...items].slice(0, 6),
    );
  }
  const column = { display: "flex", flexDirection: "column" as const, gap: 12 };
  return (
    <div style={column}>
      <label style={column}>
        父组件接受更新
        <MpInputNumber
          value={value}
          clearable
          modelEvent="input"
          onInput={(next) => log("input", next)}
          onValueChange={(next) => {
            setValue(next);
            log("update", next);
          }}
          onCommit={(next) => log("change", next)}
          onClear={() => log("clear")}
        />
      </label>
      <label style={column}>
        固定受控值，父组件不接受更新
        <MpInputNumber
          value={5}
          onValueChange={(next) => log("rejected", next)}
        />
      </label>
      <p>
        第二个输入框允许编辑草稿，提交后恢复为 5。外部回填不会触发用户 change。
      </p>
      <ol aria-live="polite">
        {logs.map((entry, index) => (
          <li key={index}>{entry}</li>
        ))}
      </ol>
    </div>
  );
}
