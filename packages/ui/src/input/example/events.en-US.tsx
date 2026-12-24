import { useState } from "react";
export default function InputEvents() {
  const [value, setValue] = useState<string | null>("Editable content");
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
        placeholder="Type and clear"
      />
      <p style={{ margin: 0 }}>
        Typing: input → onValueChange; clearing: clear → input → onValueChange → onCommit.
      </p>
      <output>{events.join(" → ") || "Waiting for interaction"}</output>
    </div>
  );
}
