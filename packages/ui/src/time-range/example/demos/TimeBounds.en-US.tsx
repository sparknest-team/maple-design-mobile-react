import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function TimeBounds() {
  const [value, setValue] = useState<string[]>(["10:30:38", "10:31:02"]);
  const [narrow, setNarrow] = useState(false);
  const min = narrow ? "10:30:40" : "10:30:38";

  function handleChange(next: TimeRangeModelValue) {
    if (next?.every((part): part is string => typeof part === "string")) {
      setValue(next);
    }
  }

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <p style={{ margin: 0 }}>Inclusive bounds: 10:30:38–10:31:02. Tightening bounds leaves the saved model intact, but out-of-range values cannot be confirmed.</p>
      <MpCheckbox checked={narrow} onValueChange={v => setNarrow(v === true)}>Tighten lower bound to 10:30:40</MpCheckbox>
      <MpTimeRange
        value={value}
        onValueChange={handleChange}
        inputEditable
        format="HH:mm:ss"
        min={min}
        max="10:31:02"
      />
      <MpTimeRangePicker
        value={value}
        onValueChange={setValue}
        format="HH:mm:ss"
        min={min}
        max="10:31:02"
      />
      <span>{JSON.stringify(value)}</span>
    </MpSpace>
  );
}
