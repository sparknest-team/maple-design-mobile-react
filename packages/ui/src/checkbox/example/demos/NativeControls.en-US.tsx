import { useState } from "react";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

export default function NativeControls() {
  const [value, setValue] = useState(false);
  const [choices, setChoices] = useState<CheckboxValue[] | null>(["read"]);

  return <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
    <p style={{ margin: 0 }}>Tab focuses; Space or Enter toggles. Disabled items are skipped; readonly items remain focusable.</p>
    <MpCheckbox name="agreement" checked={value} onValueChange={next => setValue(next === true)}>
      Agreement: {value ? "accepted" : "not accepted"}
    </MpCheckbox>
    <MpCheckbox indeterminate aria-label="Partially selected" />
    <MpCheckbox defaultChecked readOnly>Readonly checked</MpCheckbox>
    <MpCheckbox disabled>Disabled</MpCheckbox>
    <MpCheckbox status="danger">Error state</MpCheckbox>
    <MpCheckbox.Group name="permissions" aria-label="Permissions" max={2} value={choices} onValueChange={setChoices}
      options={[
        { label: "Read", value: "read" },
        { label: "Edit", value: "edit" },
        { label: "Admin", value: "admin" },
      ]} />
    <p style={{ margin: 0 }}>Select up to two: {choices?.join(", ")}</p>
  </div>;
}
