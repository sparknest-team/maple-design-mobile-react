import { useState, type CSSProperties } from "react";
import { enUS } from "@maple-design/ui-react/locale";
import type { InputNumberValue } from "@maple-design/ui-react/input-number";

type EditMode = "direct" | "popup";
const presentations = [
  { value: "direct", label: "Direct editing" },
  { value: "popup", label: "Popup editing" },
];

type Model = {
  name: string | null;
  notes: string | null;
  count: InputNumberValue;
  code: string | null;
};

const outputStyle: CSSProperties = {
  boxSizing: "border-box",
  width: "100%",
  maxHeight: 240,
  margin: 0,
  padding: 12,
  overflow: "auto",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  borderRadius: 6,
  background: "var(--mp-sys-color-surface-muted)",
  color: "var(--mp-sys-color-content-secondary)",
  fontSize: 12,
  lineHeight: 1.6,
};

export default function FormFieldText() {
  const [editMode, setEditMode] = useState<EditMode>("popup");
  const [model, setModel] = useState<Model>({ name: "Delivery request",
    notes: "Deliver during office hours.", count: 3, code: "123456" });

  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section aria-label="Text and numeric fields" style={{ display: "grid", gap: 16 }}>
        <MpForm.Item layout="vertical" label="Field presentation">
          <MpRadioGroup aria-label="Field presentation" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "popup") setEditMode(mode);
            }}/>
        </MpForm.Item>
        <MpForm model={model} editMode={editMode}>
          <MpForm.Item field="name" label="Single-line text">
            <MpInput value={model.name} onValueChange={name => setModel(previous => ({ ...previous, name }))}/>
          </MpForm.Item>
          <MpForm.Item field="notes" label="Multiline text">
            <MpTextarea value={model.notes} onValueChange={notes => setModel(previous => ({ ...previous, notes }))}/>
          </MpForm.Item>
          <MpForm.Item field="count" label="Quantity">
            <MpInputNumber min={0} max={100} value={model.count}
              onValueChange={count => setModel(previous => ({ ...previous, count }))}/>
          </MpForm.Item>
          <MpForm.Item field="code" label="Verification code">
            <MpVerificationCode aria-label="Six-digit verification code" length={6} value={model.code}
              onValueChange={code => setModel(previous => ({ ...previous, code }))}/>
          </MpForm.Item>
        </MpForm>
        <pre aria-label="Current model" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
      </section>
    </MpLocaleProvider>
  );
}
