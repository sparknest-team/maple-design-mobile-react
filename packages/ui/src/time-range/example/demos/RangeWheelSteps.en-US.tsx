import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

const step = { hour: 1, minute: 15, second: 10 };

export default function RangeWheelSteps() {
  const [use12Hours, setUse12Hours] = useState(false);
  const [value, setValue] = useState<TimeRangeModelValue>(["09:30:00", "17:00:00"]);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <p style={{ margin: 0 }}>Hourly candidates, 15-minute and 10-second intervals.</p>
      <MpCheckbox checked={use12Hours} onValueChange={v => setUse12Hours(v === true)}>
        12-hour panel; model remains HH:mm:ss
      </MpCheckbox>
      <MpTimeRange
        value={value}
        onValueChange={setValue}
        editMode="direct"
        format="HH:mm:ss"
        use12Hours={use12Hours}
        step={step}
        style={{ width: "100%", maxWidth: 360 }}
      />
      <span>{JSON.stringify(value)}</span>
    </MpSpace>
  );
}
