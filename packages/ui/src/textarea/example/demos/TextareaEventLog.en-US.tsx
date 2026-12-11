import { useState } from "react";
export default function TextareaEventLog() {
  const [value, setValue] = useState<string | null>("Editable content"),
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
        placeholder="Work notes"
        autoSize={{ minRows: 2, maxRows: 5 }}
        maxLength={100}
        showWordLimit
        onClear={() => record("clear")}
        onInput={() => record("input")}
        onCommit={() => record("onCommit")}
      />
      <MpTextarea
        line={false}
        placeholder="Borderless input"
        focusColor="#137547"
        rows={2}
      />
      <p style={{ margin: 0 }}>
        Enter inserts a newline. Blur commits the change. Clear the field to
        inspect its notifications.
      </p>
      <output>{events.join(" → ") || "Waiting for interaction"}</output>
    </div>
  );
}
