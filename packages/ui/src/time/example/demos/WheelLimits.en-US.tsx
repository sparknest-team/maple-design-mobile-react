import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

const allHours = Array.from({ length: 24 }, (_, hour) => hour);
const disabledMinutes = (hour?: number) => (hour === 10 ? [45] : []);
const disabledSeconds = (hour?: number, minute?: number) => (hour === 10 && minute === 30 ? [41, 43, 45] : []);

export default function WheelLimits() {
  const [value, setValue] = useState<TimeModelValue>("10:30:40");
  const [locked, setLocked] = useState(false);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <p style={{ margin: 0 }}>
        Inclusive 10:30:38–11:30:02. Change the hour to see dependent minutes and seconds; blocking all hours prevents
        confirmation.
      </p>
      <MpButton onClick={() => setLocked(current => !current)}>
        {locked ? "Restore choices" : "Block all hours"}
      </MpButton>
      <MpTime
        value={value}
        onValueChange={setValue}
        format="HH:mm:ss"
        min="10:30:38"
        max="11:30:02"
        disabledHours={() => (locked ? allHours : [])}
        disabledMinutes={disabledMinutes}
        disabledSeconds={disabledSeconds}
      />
      <span>{String(value ?? "")}</span>
    </MpSpace>
  );
}
