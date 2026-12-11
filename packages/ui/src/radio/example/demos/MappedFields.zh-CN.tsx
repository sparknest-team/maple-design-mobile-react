import { useState } from "react";
import type { RadioValue } from "@maple-design/ui-react/radio";

const options = [
  { name: "吃饭", id: 0 },
  { name: "睡觉", id: 1 },
  { name: "打游戏", id: 2 },
];

export default function MappedFields() {
  const [value, setValue] = useState<RadioValue | null>(0);
  return <>
    <MpRadio.Group value={value} onValueChange={setValue} options={options} fieldNames={{ label: "name", value: "id" }} />
    <div style={{ marginTop: 10 }}>当前的值: {value}</div>
  </>;
}
