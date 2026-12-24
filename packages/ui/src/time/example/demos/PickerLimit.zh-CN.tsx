import { useState } from "react";

const oddHours = Array.from({ length: 24 }, (_, hour) => hour).filter(hour => hour % 2 !== 0);
const disabledHours = () => oddHours;
const disabledMinutes = (hour?: number) => (hour === 10 ? [0, 15, 45] : []);
const disabledSeconds = (hour?: number, minute?: number) => (hour === 10 && minute === 30 ? [41, 43, 45] : []);

export default function PickerLimit() {
  const [time, setTime] = useState("10:30:40");

  return (
    <section className="wheel-boundary-demo" style={{ display: "grid", gap: 12, width: "100%" }}>
      <p style={{ margin: 0 }}>滚轮模式：可选范围 10:30:38–18:40:22（包含边界），并叠加禁用规则。</p>
      <MpTimePicker
        value={time}
        onValueChange={setTime}
        format="HH:mm:ss"
        min="10:30:38"
        max="18:40:22"
        disabledHours={disabledHours}
        disabledMinutes={disabledMinutes}
        disabledSeconds={disabledSeconds}
      />
      <p role="status" style={{ margin: 0 }}>模型：{time}</p>
    </section>
  );
}
