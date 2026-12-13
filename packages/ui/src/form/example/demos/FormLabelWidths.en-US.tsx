import { useState } from "react";

type WidthStrategy = "auto" | "columns" | "fixed";

const choices = [
  { label: "Measured", value: "auto" },
  { label: "Responsive columns", value: "columns" },
  { label: "Fixed width", value: "fixed" },
];

export default function FormLabelWidths() {
  const [mode, setMode] = useState<WidthStrategy>("auto");
  const [showExtra, setShowExtra] = useState(true);
  const [customLabel, setCustomLabel] = useState("");
  const [model, setModel] = useState({ name: "", department: "", contact: "" });

  return (
    <div style={{ display: "grid", gap: 12, minWidth: 0, maxWidth: "100%" }}>
      <MpRadioGroup
        value={mode}
        options={choices}
        aria-label="Label width strategy"
        editMode="direct"
        onValueChange={(v) => {
          if (v === "auto" || v === "columns" || v === "fixed") setMode(v);
        }}
      />
      <p style={{ margin: 0, overflowWrap: "anywhere" }}>
        Switch label width strategies while keeping entered values. Below 576px, responsive columns stack vertically; fixed labels use 6rem with an 8rem override on Contact.
      </p>
      <MpCheckbox checked={showExtra} editMode="direct" onValueChange={(v) => setShowExtra(v === true)}>
        Show extra field
      </MpCheckbox>
      <MpFormItem layout="vertical" label="Edit longest label">
        <MpInput
          value={customLabel}
          editMode="direct"
          placeholder="Contact"
          onValueChange={(v) => setCustomLabel(v ?? "")}
        />
      </MpFormItem>
      <MpForm
        model={model}
        layout="horizontal"
        labelAlign="start"
        autoLabelWidth={mode === "auto"}
        labelColFlex={mode === "fixed" ? "6rem" : undefined}
        labelColProps={mode === "columns" ? { span: 6, xs: 24, sm: 6 } : undefined}
        wrapperColProps={mode === "columns" ? { span: 18, xs: 24, sm: 18 } : undefined}
      >
        <MpFormItem field="name" label="Name">
          <MpInput
            value={model.name}
            onValueChange={(v) => setModel((prev) => ({ ...prev, name: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem field="department" label="Department">
          <MpInput
            value={model.department}
            onValueChange={(v) => setModel((prev) => ({ ...prev, department: v ?? "" }))}
          />
        </MpFormItem>
        {showExtra && (
          <MpFormItem
            field="contact"
            label={customLabel || "Contact"}
            labelColFlex={mode === "fixed" ? "8rem" : undefined}
          >
            <MpInput
              value={model.contact}
              onValueChange={(v) => setModel((prev) => ({ ...prev, contact: v ?? "" }))}
            />
          </MpFormItem>
        )}
      </MpForm>
      <p role="status" style={{ margin: 0, overflowWrap: "anywhere" }}>
        Current data: {JSON.stringify(model)}
      </p>
    </div>
  );
}
