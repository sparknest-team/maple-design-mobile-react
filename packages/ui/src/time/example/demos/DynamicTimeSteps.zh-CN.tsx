import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function DynamicTimeSteps() {
  const [value, setValue] = useState<TimeModelValue>("09:30:00");
  const [coarse, setCoarse] = useState(false);
  const [fiveHours, setFiveHours] = useState(false);
  const [blockAfternoon, setBlockAfternoon] = useState(false);
  const [accept, setAccept] = useState(true);
  const [proposals, setProposals] = useState(0);

  const step = { hour: fiveHours ? 5 : 1, minute: coarse ? 30 : 15, second: 10 };
  const disabledHours = () => (blockAfternoon ? [15] : []);

  function update(next: TimeModelValue) {
    setProposals(count => count + 1);
    if (accept) setValue(next);
  }

  return (
    <MpSpace className="time-step-demo" direction="column" size={12} style={{ width: "100%" }}>
      <MpCheckbox checked={fiveHours} onValueChange={v => setFiveHours(v === true)}>十二小时显示 + 5 小时步长</MpCheckbox>
      <MpCheckbox checked={coarse} onValueChange={v => setCoarse(v === true)}>切换为 30 分钟步长</MpCheckbox>
      <MpCheckbox checked={blockAfternoon} onValueChange={v => setBlockAfternoon(v === true)}>禁用 15 点（03 PM）</MpCheckbox>
      <MpCheckbox checked={accept} onValueChange={v => setAccept(v === true)}>父级接受更新</MpCheckbox>
      <p style={{ margin: 0 }}>确认时按当前步长重新校验；切换规则不会自动修改已提交值。</p>
      <MpTime
        editMode="direct"
        value={value}
        onValueChange={update}
        format="HH:mm:ss"
        use12Hours={fiveHours}
        step={step}
        disabledHours={disabledHours}
        style={{ width: "100%", maxWidth: 360 }}
      />
      <span>{String(value ?? "")}</span>
      <span role="status">提议次数：{proposals}</span>
    </MpSpace>
  );
}
