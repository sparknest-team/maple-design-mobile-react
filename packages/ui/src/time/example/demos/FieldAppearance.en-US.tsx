import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function FieldAppearance() {
  const [value, setValue] = useState<TimeModelValue>("09:00");
  const [hint, setHint] = useState(false);
  const [error, setError] = useState(false);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpCheckbox checked={hint} onValueChange={(checked) => setHint(checked === true)}>
        Floating hint
      </MpCheckbox>
      <MpCheckbox checked={error} onValueChange={(checked) => setError(checked === true)}>
        Explicit error state
      </MpCheckbox>
      <MpTime
        editMode="direct"
        value={value}
        onValueChange={setValue}
        format="HH:mm"
        variant="outline"
        placeholder="Choose time"
        hint={hint}
        status={error ? "danger" : undefined}
      />
      <span>{String(value ?? "")}</span>
    </MpSpace>
  );
}
