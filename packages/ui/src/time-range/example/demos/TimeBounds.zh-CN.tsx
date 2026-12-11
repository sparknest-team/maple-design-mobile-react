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
      <p style={{ margin: 0 }}>包含边界：10:30:38–10:31:02。收紧边界不会改写已有模型，但越界值无法确认。</p>
      <MpCheckbox checked={narrow} onValueChange={v => setNarrow(v === true)}>将下限调整为 10:30:40</MpCheckbox>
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
