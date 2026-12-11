import { useId, useState } from "react";

export default function FormDecoration() {
  const demoId = useId();
  const [model, setModel] = useState({ name: "", notes: "" });

  return (
    <MpForm model={model} layout="vertical">
      <MpFormItem
        field="name"
        label="Public name"
        required
        showColon
        tooltip="Shown on your profile."
        htmlFor={`${demoId}-name`}
      >
        <MpInput
          id={`${demoId}-name`}
          value={model.name}
          placeholder="Enter a public name"
          onValueChange={(v) => setModel((prev) => ({ ...prev, name: v ?? "" }))}
        />
      </MpFormItem>
      <MpFormItem
        field="notes"
        labelComponent="div"
        contentFlex={false}
        label={<span id={`${demoId}-notes-label`}>Notes</span>}
      >
        <div style={{ display: "grid", gap: 8 }}>
          <MpInput
            value={model.notes}
            aria-labelledby={`${demoId}-notes-label`}
            placeholder="Custom content layout"
            onValueChange={(v) => setModel((prev) => ({ ...prev, notes: v ?? "" }))}
          />
          <small>Use contentFlex=false to own the layout.</small>
        </div>
      </MpFormItem>
    </MpForm>
  );
}
