import { useState, type CSSProperties } from "react";
import { enUS } from "@maple-design/ui-react/locale";
import type { TimeModelValue } from "@maple-design/ui-react/time";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

type EditMode = "direct" | "popup";
const presentations = [
  { value: "direct", label: "Direct editing" },
  { value: "popup", label: "Popup editing" },
];

type Model = {
  time: TimeModelValue;
  times: TimeRangeModelValue;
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

export default function FormFieldTime() {
  const [editMode, setEditMode] = useState<EditMode>("popup");
  const [model, setModel] = useState<Model>({ time: "09:30", times: ["09:30", "18:00"] });

  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section aria-label="Time fields" style={{ display: "grid", gap: 16 }}>
        <MpForm.Item layout="vertical" label="Field presentation">
          <MpRadioGroup aria-label="Field presentation" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "popup") setEditMode(mode);
            }}/>
        </MpForm.Item>
        <MpForm model={model} editMode={editMode}>
          <MpForm.Item field="time" label="Time">
            <MpTime value={model.time} format="HH:mm" inputEditable
              onValueChange={time => setModel(previous => ({ ...previous, time }))}/>
          </MpForm.Item>
          <MpForm.Item field="times" label="Time range">
            <MpTimeRange value={model.times} format="HH:mm" inputEditable
              onValueChange={times => setModel(previous => ({ ...previous, times }))}/>
          </MpForm.Item>
        </MpForm>
        <pre aria-label="Current model" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
      </section>
    </MpLocaleProvider>
  );
}
