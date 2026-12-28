import { useState, type CSSProperties } from "react";

interface ChangeRecord {
  field: string;
  value: unknown;
  source: string;
}

const outputStyle: CSSProperties = {
  boxSizing: "border-box",
  width: "100%",
  margin: 0,
  padding: 12,
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  borderRadius: 6,
  background: "var(--mp-sys-color-surface-muted)",
  color: "var(--mp-sys-color-content-secondary)",
  fontSize: 12,
  lineHeight: 1.6,
};

export default function FormChangeSource() {
  const [model, setModel] = useState<{
    input: string;
    textarea: string;
    number: number | null | undefined;
    toggle: boolean;
  }>({
    input: "Draft",
    textarea: "Notes",
    number: 1,
    toggle: false,
  });
  const [changes, setChanges] = useState<ChangeRecord[]>([]);

  function record(field: string, value: unknown, event?: { type?: string }) {
    setChanges((prev) => [{ field, value, source: event?.type || "programmatic" }, ...prev]);
  }

  return (
    <MpSpace direction="column" align="stretch" size={12}>
      <p style={{ margin: 0 }}>Open a field, edit and save to inspect its confirmation source.</p>
      <MpInput
        aria-label="Single-line input"
        value={model.input}
        editMode="popup"
        onChange={(value, event) => {
          setModel((prev) => ({ ...prev, input: value ?? "" }));
          record("input", value, event);
        }}
      />
      <MpTextarea
        aria-label="Multiline notes"
        value={model.textarea}
        editMode="popup"
        onChange={(value, event) => {
          setModel((prev) => ({ ...prev, textarea: value ?? "" }));
          record("textarea", value, event);
        }}
      />
      <MpInputNumber
        aria-label="Quantity"
        value={model.number}
        editMode="popup"
        onChange={(value, event) => {
          setModel((prev) => ({ ...prev, number: value }));
          record("number", value, event);
        }}
      />
      <MpSwitch
        aria-label="Toggle"
        value={model.toggle}
        editMode="popup"
        onChange={(value, event) => {
          setModel((prev) => ({ ...prev, toggle: value === true }));
          record("switch", value, event);
        }}
      />
      <pre role="status" style={outputStyle}>
        {JSON.stringify(changes, null, 2)}
      </pre>
    </MpSpace>
  );
}
