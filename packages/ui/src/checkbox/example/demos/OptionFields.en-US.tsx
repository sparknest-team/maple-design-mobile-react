import { useState } from "react";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

const options = [
  { id: false, title: "Boolean false" },
  { id: 0, title: "Number 0" },
  { id: "", title: "Empty string" },
  { id: "locked", title: "Read-only choice", locked: true },
  { id: "disabled", title: "Disabled choice", unavailable: true },
];

export default function OptionFields() {
  const [value, setValue] = useState<CheckboxValue[]>(["locked"]);
  return <div>
    <MpCheckbox.Group editMode="direct" orientation="vertical" aria-label="Mapped choices"
      value={value} onValueChange={next => setValue(next ?? [])} options={options}
      fieldNames={{ value: "id", label: "title", readonly: "locked", disabled: "unavailable" }}
      renderLabel={({ data, checked }) => <>{String(data.title)}{checked && <small aria-hidden="true"> · selected</small>}</>} />
    <output aria-label="Selected values">{JSON.stringify(value)}</output>
  </div>;
}
