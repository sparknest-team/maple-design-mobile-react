import { useState } from "react";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

const options = [
  { id: false, name: "Boolean false" },
  { id: 0, name: "Number zero" },
  { id: "", name: "Empty string" },
  { id: "locked", name: "Read-only option", locked: true },
  { id: "disabled", name: "Disabled option", unavailable: true },
];
const renderedOptions = [{
  value: "render",
  label: (_data: unknown, checked: boolean) => <strong style={{ fontWeight: 600 }}>{checked ? "Selected" : "Rendered label"}</strong>,
}];

export default function OptionData() {
  const [value, setValue] = useState<CheckboxValue[] | null>(["locked"]);
  return <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
    <p style={{ margin: 0 }}>Field mapping and label slots. Read-only options can receive focus; disabled options cannot be edited.</p>
    <MpCheckbox.Group value={value} onValueChange={setValue} options={options} orientation="vertical"
      fieldNames={{ value: "id", label: "name", disabled: "unavailable", readonly: "locked" }}
      renderLabel={({ data, checked }) => <>{String(data.label)} {checked ? "✓" : ""}</>} />
    <p style={{ margin: 0 }}>Current value: {JSON.stringify(value)}</p>
    <MpButton onClick={() => setValue([])}>Clear</MpButton>
    <p style={{ margin: 0 }}>Labels also support render functions. Omitting options uses the default slot; passing [] renders an empty group.</p>
    <MpCheckbox.Group options={renderedOptions} />
  </section>;
}
