import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

const allHours = Array.from({ length: 24 }, (_, hour) => hour);
const disabledMinutes = (hour?: number) => (hour === 10 ? [45] : []);
const disabledSeconds = (hour?: number, minute?: number) => (hour === 10 && minute === 30 ? [41, 43, 45] : []);

export default function DependentRangeChoices() {
  const [locked, setLocked] = useState(false);
  const [value, setValue] = useState<TimeRangeModelValue>(["10:30:40", "11:00:00"]);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <p style={{ margin: 0 }}>Allowed range 10:30:38–11:30:02. Minutes and seconds follow the chosen hour; blocking all hours disables confirmation.</p>
      <MpButton onClick={() => setLocked(current => !current)}>
        {locked ? "Restore choices" : "Block all hours"}
      </MpButton>
      <MpTimeRange
        value={value}
        onValueChange={setValue}
        format="HH:mm:ss"
        panelType="picker"
        min="10:30:38"
        max="11:30:02"
        disabledHours={() => (locked ? allHours : [])}
        disabledMinutes={disabledMinutes}
        disabledSeconds={disabledSeconds}
      />
      <span>{JSON.stringify(value)}</span>
    </MpSpace>
  );
}
