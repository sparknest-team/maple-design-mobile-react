import { useState, type CSSProperties } from "react";

type EditMode = "direct" | "popup";
type Layout = "vertical" | "horizontal" | "inline";

const modeOptions = (["direct", "popup"] as const).map((value) => ({ label: value, value }));
const layoutOptions = (["vertical", "horizontal", "inline"] as const).map((value) => ({ label: value, value }));

const options = [
  { value: 1, label: "Engineering equipment" },
  { value: 2, label: "Design equipment" },
  { value: 3, label: "Operations equipment" },
];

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

export default function FormFieldPresentation() {
  const [editMode, setEditMode] = useState<EditMode>("popup");
  const [readPretty, setReadPretty] = useState(false);
  const [layout, setLayout] = useState<Layout>("horizontal");
  const [form, setForm] = useState({
    name: "Confirm to save by default",
    deviceIds: [2],
    note: "This field always uses direct editing.",
    summary: "Read-only display",
  });
  const [status, setStatus] = useState("");

  const presentationHint = readPretty
    ? 'Shows saved values. The "Field override direct" item stays editable via readPretty=false.'
    : editMode === "direct"
      ? "Edit to update the model immediately. Selecting a device requires no extra confirmation."
      : "Open the editor to make changes. Confirm to update the model or cancel to discard.";

  return (
    <MpSpace direction="column" align="stretch" size={16}>
      <MpFormItem layout="vertical" size="sm" label="Form Presentation">
        <MpRadioGroup
          value={editMode}
          aria-label="Form Presentation"
          options={modeOptions}
          variant="enclosed"
          size="sm"
          editMode="direct"
          onValueChange={(v) => {
            if (v === "direct" || v === "popup") setEditMode(v);
          }}
        />
      </MpFormItem>
      <MpFormItem layout="vertical" size="sm" label="layout">
        <MpRadioGroup
          value={layout}
          aria-label="layout"
          options={layoutOptions}
          variant="enclosed"
          size="sm"
          editMode="direct"
          onValueChange={(v) => {
            if (v === "vertical" || v === "horizontal" || v === "inline") setLayout(v);
          }}
        />
      </MpFormItem>
      <MpSpace wrap>
        <MpCheckbox checked={readPretty} editMode="direct" onValueChange={(v) => setReadPretty(v === true)}>
          Reading readPretty
        </MpCheckbox>
      </MpSpace>
      <p style={{ margin: 0 }}>
        {presentationHint}
        <br />
        The first two inherit Form presentation. The last two examples override individual fields.
      </p>
      <MpForm
        layout={layout}
        model={form}
        editMode={editMode}
        readPretty={readPretty}
        onSubmitSuccess={() => setStatus("Form submitted")}
        onSubmitFailed={() => setStatus("Finish editing or correct the validation errors.")}
      >
        <MpFormItem field="name" label="Name" rules={[(value) => Boolean(value) || "Name cannot be empty"]}>
          <MpInput
            value={form.name}
            placeholder="Enter name"
            clearable
            onValueChange={(v) => setForm((prev) => ({ ...prev, name: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem
          field="deviceIds"
          label="Device"
          rules={[(value) => (Array.isArray(value) && value.length > 0) || "Select a device"]}
        >
          <MpSelect
            value={form.deviceIds}
            options={options}
            multiple
            filterable
            limit={3}
            placeholder="Search devices"
            onValueChange={(v) =>
              setForm((prev) => ({
                ...prev,
                deviceIds: Array.isArray(v) ? v.filter((item): item is number => typeof item === "number") : [],
              }))
            }
          />
        </MpFormItem>
        <MpFormItem field="note" label="Field override direct" editMode="direct" readPretty={false}>
          <MpInput
            value={form.note}
            onValueChange={(v) => setForm((prev) => ({ ...prev, note: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem field="summary" label="Fixed readPretty" readPretty>
          <MpInput
            value={form.summary}
            onValueChange={(v) => setForm((prev) => ({ ...prev, summary: v ?? "" }))}
          />
        </MpFormItem>
        <MpButton htmlType="submit">Submit form</MpButton>
      </MpForm>
      <pre style={outputStyle} role="status">
        Current model: {JSON.stringify(form)}
      </pre>
      {status && <p role="status">{status}</p>}
    </MpSpace>
  );
}
