import { useState } from "react";

type Layout = "vertical" | "horizontal" | "inline";
type EditMode = "direct" | "popup";
type ContentAlign = "start" | "center" | "end";

const layoutOptions = (["vertical", "horizontal", "inline"] as const).map((value) => ({ label: value, value }));
const itemLayoutOptions = [{ label: "Inherit", value: "inherit" }, ...layoutOptions];
const modeOptions = [
  { label: "Direct", value: "direct" },
  { label: "Popup", value: "popup" },
];
const contentAlignOptions = (["start", "center", "end"] as const).map((value) => ({
  label: value,
  value,
}));

const description: Record<Layout, string> = {
  vertical: "Labels appear above controls, with each field on its own row.",
  horizontal: "Labels appear beside controls, with each field on its own row.",
  inline: "Fields flow alongside one another and wrap when space runs out.",
};

const modeDescription = {
  direct: "Edit values directly in the form.",
  popup: "Click a value to edit it in a popup; confirm to save.",
  readPretty: "Show saved values as text. Compare alignment and wrapping with the labels.",
};

export default function FormLayoutComparison() {
  const [layout, setLayout] = useState<Layout>("vertical");
  const [itemLayout, setItemLayout] = useState<Layout | "inherit">("inherit");
  const [mode, setMode] = useState<EditMode>("direct");
  const [readPretty, setReadPretty] = useState(false);
  const [contentAlign, setContentAlign] = useState<ContentAlign>("start");
  const [model, setModel] = useState({
    name: "Alex",
    department: "Product design",
    notes: "Review progress every Wednesday and confirm the weekly plan.",
  });

  return (
    <MpSpace direction="column" align="stretch" size={16}>
      <style>{".layout-comparison-form .mp-form-item--inline { width: min(100%, 22rem); margin-inline-end: 0; }"}</style>
      <MpForm layout="vertical" editMode="direct">
        <MpFormItem label="Form layout">
          <MpRadioGroup
            value={layout}
            aria-label="Form layout"
            options={layoutOptions}
            variant="enclosed"
            size="sm"
            onValueChange={(v) => {
              if (v === "vertical" || v === "horizontal" || v === "inline") setLayout(v);
            }}
          />
        </MpFormItem>
        <MpFormItem label="Notes layout">
          <MpRadioGroup
            value={itemLayout}
            aria-label="Notes layout"
            options={itemLayoutOptions}
            size="sm"
            onValueChange={(v) => {
              if (v === "inherit" || v === "vertical" || v === "horizontal" || v === "inline") setItemLayout(v);
            }}
          />
        </MpFormItem>
        <MpFormItem label="Edit mode">
          <MpRadioGroup
            value={mode}
            aria-label="Edit mode"
            options={modeOptions}
            variant="enclosed"
            size="sm"
            onValueChange={(v) => {
              if (v === "direct" || v === "popup") setMode(v);
            }}
          />
        </MpFormItem>
        <MpFormItem label="Content alignment">
          <MpRadioGroup
            value={contentAlign}
            aria-label="Content alignment"
            options={contentAlignOptions}
            variant="enclosed"
            size="sm"
            onValueChange={(v) => {
              if (v === "start" || v === "center" || v === "end") setContentAlign(v);
            }}
          />
        </MpFormItem>
        <MpFormItem label="Read only display (readPretty)">
          <MpCheckbox checked={readPretty} onValueChange={(v) => setReadPretty(v === true)}>
            readPretty
          </MpCheckbox>
        </MpFormItem>
      </MpForm>
      <p style={{ margin: 0, overflowWrap: "anywhere" }}>
        Switch between direct and popup editing and toggle readPretty independently. Switch contentAlign to compare value alignment; Notes can also override the form layout.
        <br />
        {description[layout]}
        <br />
        {modeDescription[readPretty ? "readPretty" : mode]}
      </p>
      <MpForm
        className="layout-comparison-form"
        model={model}
        layout={layout}
        contentAlign={contentAlign}
        editMode={mode}
        readPretty={readPretty}
        labelAlign="start"
        labelColFlex="6rem"
      >
        <MpFormItem field="name" label="Name" required>
          <MpInput
            value={model.name}
            placeholder="Enter a value"
            onValueChange={(v) => setModel((prev) => ({ ...prev, name: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem field="department" label="Team">
          <MpInput
            value={model.department}
            placeholder="Enter a value"
            onValueChange={(v) => setModel((prev) => ({ ...prev, department: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem
          field="notes"
          label="Notes"
          layout={itemLayout === "inherit" ? undefined : itemLayout}
          help="Help stays below the control as the layout changes."
        >
          <MpInput
            value={model.notes}
            placeholder="Enter a value"
            onValueChange={(v) => setModel((prev) => ({ ...prev, notes: v ?? "" }))}
          />
        </MpFormItem>
      </MpForm>
      <p role="status" style={{ margin: 0, overflowWrap: "anywhere" }}>
        Current values: {JSON.stringify(model)}
      </p>
    </MpSpace>
  );
}
