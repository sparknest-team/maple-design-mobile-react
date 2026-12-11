import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function FieldAppearance() {
  const [value, setValue] = useState<TimeRangeModelValue>(["09:00", "18:00"]);
  const [hint, setHint] = useState(false);
  const [error, setError] = useState(false);
  const [line, setLine] = useState(true);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpCheckbox checked={hint} onValueChange={checked => setHint(checked === true)}>Floating hint</MpCheckbox>
      <MpCheckbox checked={error} onValueChange={checked => setError(checked === true)}>Explicit error state</MpCheckbox>
      <MpCheckbox checked={line} onValueChange={checked => setLine(checked === true)}>Border / underline</MpCheckbox>
      <MpTimeRange
        value={value}
        onValueChange={setValue}
        format="HH:mm"
        variant="outline"
        placeholder={["Start time", "End time"]}
        hint={hint}
        error={error}
        line={line}
        focusColor="#6750a4"
        separator=" → "
      />
      <span>{value?.join(" → ") ?? ""}</span>
    </MpSpace>
  );
}
