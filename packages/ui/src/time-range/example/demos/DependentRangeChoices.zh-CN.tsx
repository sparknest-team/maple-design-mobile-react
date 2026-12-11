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
      <p style={{ margin: 0 }}>可选范围 10:30:38–11:30:02。切换小时后分钟和秒联动；禁用全部小时后无法确认。</p>
      <MpButton onClick={() => setLocked(current => !current)}>
        {locked ? "恢复可选" : "禁用全部小时"}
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
