import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<TimeRangeModelValue>(["09:30:00", "10:30:00"]);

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
      <MpSpace size={8}>
        <MpSwitch value={editable} onValueChange={next => setEditable(next === true)} aria-label="Allow editing" />
        <span>Allow editing / search</span>
      </MpSpace>
      <MpTimeRange
        value={value}
        onValueChange={setValue}
        editMode="direct"
        openTriggerTarget={target}
        inputEditable={editable}
      />
      <p style={{ margin: 0 }}>When editing is off, existing text can be copied; in icon-only mode, editing does not open the panel.</p>
    </MpSpace>
  );
}
