import { useState, type CSSProperties } from "react";
import { enUS } from "@maple-design/ui-react/locale";
import type { UploadFileItem } from "@maple-design/ui-react/upload";

type EditMode = "direct" | "popup";
const presentations = [
  { value: "direct", label: "Direct editing" },
  { value: "popup", label: "Popup editing" },
];

type Model = { attachments: UploadFileItem[] };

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

export default function FormFieldUpload() {
  const [editMode, setEditMode] = useState<EditMode>("popup");
  const [model, setModel] = useState<Model>({ attachments: [] });

  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section aria-label="Attachment field" style={{ display: "grid", gap: 16 }}>
        <MpForm.Item layout="vertical" label="Field presentation">
          <MpRadioGroup aria-label="Field presentation" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "popup") setEditMode(mode);
            }}/>
        </MpForm.Item>
        <MpForm model={model} editMode={editMode}>
          <MpForm.Item field="attachments" label="Attachments">
            <MpUpload autoUpload={false} value={model.attachments}
              onValueChange={attachments => setModel(previous => ({ ...previous, attachments }))}/>
          </MpForm.Item>
        </MpForm>
        <pre aria-label="Current model" style={outputStyle}>{JSON.stringify({
          attachments: model.attachments.map(({ name, status }) => ({ name, status })),
        }, null, 2)}</pre>
      </section>
    </MpLocaleProvider>
  );
}
