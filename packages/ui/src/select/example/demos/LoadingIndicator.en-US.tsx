import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";
const options = [
  { value: "beijing", label: "Beijing" },
  { value: "shanghai", label: "Shanghai" },
  { value: "guangzhou", label: "Guangzhou" },
];
export default function LoadingIndicator() {
  const [busy, setBusy] = useState(true);
  const [value, setValue] = useState<SelectProps["value"]>("beijing");
  const [selected, setSelected] = useState<SelectProps["value"]>(["beijing"]);
  return (
    <MpSpace direction="column" size={16} style={{ width: "100%" }}>
      <MpForm layout="vertical">
        <MpFormItem label="Loading">
          <MpSwitch
            value={busy}
            onValueChange={(next) => setBusy(next === true)}
          />
        </MpFormItem>
        <MpFormItem label="Default">
          <MpSelect
            value={value}
            onValueChange={setValue}
            loading={busy}
            options={options}
            editMode="direct"
            loadingMode="default"
          />
        </MpFormItem>
        <MpFormItem label="Line">
          <MpSelect
            value={value}
            onValueChange={setValue}
            loading={busy}
            options={options}
            editMode="direct"
            loadingMode="line"
          />
        </MpFormItem>
        <MpFormItem label="Multiple actions">
          <MpSelect
            value={selected}
            onValueChange={setSelected}
            loading={busy}
            options={options}
            multiple
            clearable
            filterable
            editMode="direct"
          />
        </MpFormItem>
      </MpForm>
      <p>
        Loading pauses selection, clearing and removal while search remains
        editable.
      </p>
    </MpSpace>
  );
}
