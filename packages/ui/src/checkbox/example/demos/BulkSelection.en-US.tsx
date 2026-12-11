import { useRef, useState } from "react";
import type { CheckboxGroupInstance, CheckboxValue } from "@maple-design/ui-react/checkbox";

const choices = [
  { code: "email", title: "Email" },
  { code: "sms", title: "SMS" },
  { code: "push", title: "App notifications" },
];

export default function BulkSelection() {
  const group = useRef<CheckboxGroupInstance>(null);
  const [value, setValue] = useState<CheckboxValue[]>([]);
  const [vertical, setVertical] = useState(false);

  return <div style={{ display: "grid", gap: 12 }}>
    <MpCheckbox checked={vertical} onValueChange={next => setVertical(next === true)}>Vertical layout</MpCheckbox>
    <MpCheckbox.Group ref={group} max={2} value={value} onValueChange={next => setValue(next ?? [])}
      orientation={vertical ? "vertical" : "horizontal"} options={choices}
      fieldNames={{ value: "code", label: "title" }} aria-label="Select up to two channels" />
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <MpButton onClick={() => group.current?.checkAll()}>Check available options</MpButton>
      <MpButton onClick={() => group.current?.inverseAll()}>Invert selection</MpButton>
    </div>
    <output aria-label="Selected channels">{JSON.stringify(value)}</output>
  </div>;
}
