import { useState } from "react";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

const options = [
  { name: "吃饭", id: 0 },
  { name: "睡觉", id: 1 },
  { name: "游戏", id: 2 },
];

export default function MappedFields() {
  const [value, setValue] = useState<CheckboxValue[] | null>([]);
  return <>
    <MpCheckbox.Group value={value} onValueChange={setValue} options={options} fieldNames={{ label: "name", value: "id" }} />
    <div style={{ marginTop: 10 }}>当前的值: {JSON.stringify(value, null, 2)}</div>
  </>;
}
