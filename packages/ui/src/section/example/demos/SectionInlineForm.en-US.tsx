import { useState } from "react";

export default function SectionInlineForm() {
  const [model, setModel] = useState({ name: "", department: "" });

  return (
    <MpForm model={model} layout="inline" editMode="direct">
      <MpSection title="Member details" showMarker>
        <MpFormItem field="name" label="Name">
          <MpInput value={model.name} onValueChange={name => setModel(previous => ({ ...previous, name: name ?? "" }))} />
        </MpFormItem>
        <MpFormItem field="department" label="Team">
          <MpInput value={model.department} onValueChange={department => setModel(previous => ({ ...previous, department: department ?? "" }))} />
        </MpFormItem>
      </MpSection>
    </MpForm>
  );
}
