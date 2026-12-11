import { useState } from "react";

export default function SectionInlineForm() {
  const [model, setModel] = useState({ name: "", department: "" });

  return (
    <MpForm model={model} layout="inline" editMode="direct">
      <MpSection title="成员信息" showMarker>
        <MpFormItem field="name" label="姓名">
          <MpInput value={model.name} onValueChange={name => setModel(previous => ({ ...previous, name: name ?? "" }))} />
        </MpFormItem>
        <MpFormItem field="department" label="部门">
          <MpInput value={model.department} onValueChange={department => setModel(previous => ({ ...previous, department: department ?? "" }))} />
        </MpFormItem>
      </MpSection>
    </MpForm>
  );
}
