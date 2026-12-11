import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function TimeTextEntry() {
  const [value, setValue] = useState<TimeModelValue>("09:00");
  const [editable, setEditable] = useState(true);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpCheckbox checked={editable} onValueChange={v => setEditable(v === true)}>Allow text entry</MpCheckbox>
      <p style={{ margin: 0 }}>
        Enter or blur to commit; Escape to cancel. Allowed range: 08:00–18:00. Use the clock button or ArrowDown to open
        the panel.
      </p>
      <MpTime
        value={value}
        onValueChange={setValue}
        editMode="direct"
        inputEditable={editable}
        format="HH:mm"
        min="08:00"
        max="18:00"
        clearable
      />
      <span>{value === undefined ? "undefined" : String(value ?? "")}</span>
    </MpSpace>
  );
}
