import { useState } from "react";
import type { RadioValue } from "@maple-design/ui-react/radio";

const options = [
  { name: "Eat", id: 0 },
  { name: "Sleep", id: 1 },
  { name: "Game", id: 2 },
];

export default function MappedFields() {
  const [value, setValue] = useState<RadioValue | null>(0);
  return <>
    <MpRadio.Group value={value} onValueChange={setValue} options={options} fieldNames={{ label: "name", value: "id" }} />
    <div style={{ marginTop: 10 }}>Current value: {value}</div>
  </>;
}
