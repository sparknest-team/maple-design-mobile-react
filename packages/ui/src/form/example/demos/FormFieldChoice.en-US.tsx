import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";
import type { RadioValue } from "@maple-design/ui-react/radio";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

type EditMode = "direct" | "popup";
const presentations = [
  { value: "direct", label: "Direct editing" },
  { value: "popup", label: "Popup editing" },
];

const teams = [
  { value: "dev", label: "Engineering" },
  { value: "design", label: "Design" },
  { value: "ops", label: "Operations" },
];

type Model = {
  enabled: boolean;
  agreed: boolean;
  teams: CheckboxValue[];
  role: RadioValue | null;
};

export default function FormFieldChoice() {
  const [editMode, setEditMode] = useState<EditMode>("popup");
  const [model, setModel] = useState<Model>({ enabled: true, agreed: true, teams: ["dev", "design"], role: "dev" });

  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <section aria-label="Boolean and choice fields">
        <MpForm.Item layout="vertical" label="Field presentation">
          <MpRadioGroup aria-label="Field presentation" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "popup") setEditMode(mode);
            }}/>
        </MpForm.Item>
        <MpForm model={model} editMode={editMode}>
          <MpForm.Item field="enabled" label="Enabled">
            <MpSwitch value={model.enabled} onValueChange={enabled => setModel(previous => ({ ...previous, enabled: enabled === true }))}/>
          </MpForm.Item>
          <MpForm.Item field="agreed" label="Acknowledgement">
            <MpCheckbox checked={model.agreed} onValueChange={agreed => setModel(previous => ({ ...previous, agreed: agreed === true }))}>I have read the instructions</MpCheckbox>
          </MpForm.Item>
          <MpForm.Item field="teams" label="Collaborating teams">
            <MpCheckboxGroup options={teams} value={model.teams}
              onValueChange={value => setModel(previous => ({ ...previous, teams: value ?? [] }))}/>
          </MpForm.Item>
          <MpForm.Item field="role" label="Department">
            <MpRadioGroup options={teams} value={model.role} onValueChange={role => setModel(previous => ({ ...previous, role }))}/>
          </MpForm.Item>
        </MpForm>
        <pre>{JSON.stringify(model, null, 2)}</pre>
      </section>
    </MpLocaleProvider>
  );
}
