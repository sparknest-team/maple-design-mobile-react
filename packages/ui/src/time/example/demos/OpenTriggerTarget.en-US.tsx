import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<TimeModelValue>("09:30:00");

  return (
    <MpSpace direction="column" size={12}>
      <MpRadioGroup
        value={target}
        onValueChange={next => setTarget(next === "field" ? "field" : "icon")}
        aria-label="Panel trigger"
        options={[
          { label: "Whole field", value: "field" },
          { label: "Icon only", value: "icon" },
        ]}
      />
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <MpSwitch value={editable} onValueChange={next => setEditable(next === true)} aria-label="Allow editing" />
        <span>Allow editing / Search</span>
      </label>
      <MpTime value={value} onValueChange={setValue} editMode="direct" openTriggerTarget={target} inputEditable={editable} />
      <p style={{ margin: 0 }}>Turn editing off to copy the existing text. In icon-only mode, editing keeps the panel closed.</p>
    </MpSpace>
  );
}
