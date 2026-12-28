import { useState, type CSSProperties } from "react";
import { enUS } from "@maple-design/ui-react/locale";
import type { SelectOption } from "@maple-design/ui-react/select";
import type { AutoCompleteEntry } from "@maple-design/ui-react/auto-complete";

type EditMode = "direct" | "popup";
const presentations = [
  { value: "direct", label: "Direct editing" },
  { value: "popup", label: "Popup editing" },
];

const devices: SelectOption[] = [
  { isGroup: true, label: "Frequently used devices", options: [
    { value: "laptop", label: "Laptop" },
    { value: "phone", label: "Phone" },
    { value: "tablet", label: "Tablet" },
  ] },
  { isGroup: true, label: "Other devices", options: [
    { value: "desktop", label: "Desktop workstation" },
    { value: "watch", label: "Smartwatch (unavailable)", disabled: true },
  ] },
];

const suggestions: AutoCompleteEntry[] = [
  { isGroup: true, label: "Engineering team", options: [
    { value: "Engineering" },
    { value: "Engineering platform" },
    { value: "Engineering infrastructure" },
  ] },
  { isGroup: true, label: "Partner team", options: [
    { value: "Design" },
    { value: "Operations" },
    { value: "Archive team", disabled: true },
  ] },
];

const people = [
  { value: "lin", label: "Alex Lin · Engineering" },
  { value: "chen", label: "Chen Chen · Design" },
  { value: "zhou", label: "Ning Zhou · Operations" },
];

type Model = {
  device: string;
  devices: string[];
  keyword: string | null;
  person: string;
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

export default function FormFieldSelection() {
  const [editMode, setEditMode] = useState<EditMode>("popup");
  const [model, setModel] = useState<Model>({ device: "laptop", devices: ["laptop", "phone"], keyword: "Engineering", person: "lin" });

  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section aria-label="Select and autocomplete fields" style={{ display: "grid", gap: 16 }}>
        <MpForm.Item layout="vertical" label="Field presentation">
          <MpRadioGroup aria-label="Field presentation" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "popup") setEditMode(mode);
            }}/>
        </MpForm.Item>
        <MpForm model={model} editMode={editMode}>
          <MpForm.Item field="device" label="Select one device">
            <MpSelect options={devices} filterable value={model.device}
              onValueChange={device => setModel(previous => ({ ...previous, device: typeof device === "string" ? device : "" }))}/>
          </MpForm.Item>
          <MpForm.Item field="devices" label="Select multiple devices">
            <MpSelect options={devices} multiple filterable limit={3} value={model.devices}
              onValueChange={devices => setModel(previous => ({ ...previous, devices: Array.isArray(devices) ? devices.filter(item => typeof item === "string") : [] }))}/>
          </MpForm.Item>
          <MpForm.Item field="keyword" label="Autocomplete">
            <MpAutoComplete options={suggestions} clearable placeholder="Enter or select a team"
              value={model.keyword} onValueChange={keyword => setModel(previous => ({ ...previous, keyword }))}/>
          </MpForm.Item>
          <MpForm.Item field="person" label="Staff">
            <MpSelect options={people} clearable showExtraOptions={false} filterable placeholder="Search people"
              value={model.person} onValueChange={person => setModel(previous => ({ ...previous, person: typeof person === "string" ? person : "" }))}/>
          </MpForm.Item>
        </MpForm>
        <pre aria-label="Current model" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
      </section>
    </MpLocaleProvider>
  );
}
