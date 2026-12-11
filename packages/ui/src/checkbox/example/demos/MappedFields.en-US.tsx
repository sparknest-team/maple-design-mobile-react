import { useState } from "react";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

const options = [
  { name: "Eat", id: 0 },
  { name: "Sleep", id: 1 },
  { name: "Game", id: 2 },
];

export default function MappedFields() {
  const [value, setValue] = useState<CheckboxValue[] | null>([]);
  return <>
    <MpCheckbox.Group value={value} onValueChange={setValue} options={options} fieldNames={{ label: "name", value: "id" }} />
    <div style={{ marginTop: 10 }}>Current value: {JSON.stringify(value, null, 2)}</div>
  </>;
}
