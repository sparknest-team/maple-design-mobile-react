import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";
const options = [
  { value: "", label: "All" },
  { value: "active", label: "Active" },
];
export default function SelectEmptyValues() {
  const [status, setStatus] = useState<SelectProps["value"]>("");
  const [multiple, setMultiple] = useState<SelectProps["value"]>(["active"]);
  const [optional, setOptional] = useState<SelectProps["value"]>("active");
  return (
    <MpSpace direction="column">
      <p>
        All uses an empty string as a valid option value. Clearing produces
        null.
      </p>
      <MpForm model={{ status }} layout="vertical">
        <MpFormItem field="status" label="Status">
          <MpSelect
            value={status}
            onValueChange={setStatus}
            options={options}
            editMode="direct"
            clearable
            emptyValues={[null, undefined]}
            emptyValue={null}
          />
        </MpFormItem>
      </MpForm>
      <MpButton onClick={() => setStatus("")}>Choose All</MpButton>
      <p>
        {" "}
        Current model: <output>{JSON.stringify(status)}</output>
      </p>
      <MpForm layout="vertical">
        <MpFormItem label="Multiple: clear to []">
          <MpSelect
            value={multiple}
            onValueChange={setMultiple}
            options={options}
            editMode="direct"
            multiple
            clearable
            emptyValue={() => []}
          />
          <output>{JSON.stringify(multiple)}</output>
        </MpFormItem>
        <MpFormItem label="Single: clear to undefined">
          <MpSelect
            value={optional}
            onValueChange={setOptional}
            options={options}
            editMode="direct"
            clearable
            emptyValue={() => undefined}
          />
          <output>{String(optional)}</output>
        </MpFormItem>
      </MpForm>
    </MpSpace>
  );
}
