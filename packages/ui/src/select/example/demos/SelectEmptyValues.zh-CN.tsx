import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";
const options = [
  { value: "", label: "全部" },
  { value: "active", label: "启用" },
];
export default function SelectEmptyValues() {
  const [status, setStatus] = useState<SelectProps["value"]>("");
  const [multiple, setMultiple] = useState<SelectProps["value"]>(["active"]);
  const [optional, setOptional] = useState<SelectProps["value"]>("active");
  return (
    <MpSpace direction="column">
      <p>“全部”的值是空字符串，仍是有效选项；点击清空返回 null。</p>
      <MpForm model={{ status }} layout="vertical">
        <MpFormItem field="status" label="状态">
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
      <MpButton onClick={() => setStatus("")}>选择“全部”</MpButton>
      <p>
        {" "}
        当前模型: <output>{JSON.stringify(status)}</output>
      </p>
      <MpForm layout="vertical">
        <MpFormItem label="多选：清空返回 []">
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
        <MpFormItem label="单选：清空返回 undefined">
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
