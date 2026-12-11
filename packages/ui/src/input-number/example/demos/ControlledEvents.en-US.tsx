import { useState } from "react";
type Model = number | null | undefined;
export default function ControlledEvents() {
  const [value, setValue] = useState<Model>(1);
  const [logs, setLogs] = useState<string[]>([]);
  function log(name: string, next?: Model) {
    setLogs((items) =>
      [name + ": " + String(next ?? "empty"), ...items].slice(0, 6),
    );
  }
  const column = { display: "flex", flexDirection: "column" as const, gap: 12 };
  return (
    <div style={column}>
      <label style={column}>
        Parent accepts updates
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
        Fixed controlled value; parent rejects updates
        <MpInputNumber
          value={5}
          onValueChange={(next) => log("rejected", next)}
        />
      </label>
      <p>
        Edit the second draft and commit to restore 5. Updating the value
        externally does not emit a user change.
      </p>
      <ol aria-live="polite">
        {logs.map((entry, index) => (
          <li key={index}>{entry}</li>
        ))}
      </ol>
    </div>
  );
}
