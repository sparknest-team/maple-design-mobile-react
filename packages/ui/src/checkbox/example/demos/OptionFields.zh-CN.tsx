import { useState } from "react";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

const options = [
  { id: false, title: "布尔 false" },
  { id: 0, title: "数字 0" },
  { id: "", title: "空字符串" },
  { id: "locked", title: "只读选项", locked: true },
  { id: "disabled", title: "禁用选项", unavailable: true },
];

export default function OptionFields() {
  const [value, setValue] = useState<CheckboxValue[]>(["locked"]);
  return <div>
    <MpCheckbox.Group editMode="direct" orientation="vertical" aria-label="字段映射示例"
      value={value} onValueChange={next => setValue(next ?? [])} options={options}
      fieldNames={{ value: "id", label: "title", readonly: "locked", disabled: "unavailable" }}
      renderLabel={({ data, checked }) => <>{String(data.title)}{checked && <small aria-hidden="true"> · 已选</small>}</>} />
    <output aria-label="已选值">{JSON.stringify(value)}</output>
  </div>;
}
