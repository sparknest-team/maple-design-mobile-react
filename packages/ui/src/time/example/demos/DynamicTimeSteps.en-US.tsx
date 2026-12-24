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
      <MpCheckbox checked={fiveHours} onValueChange={v => setFiveHours(v === true)}>12-hour display with a 5-hour step</MpCheckbox>
      <MpCheckbox checked={coarse} onValueChange={v => setCoarse(v === true)}>Use 30-minute intervals</MpCheckbox>
      <MpCheckbox checked={blockAfternoon} onValueChange={v => setBlockAfternoon(v === true)}>Disable 15:00 (03 PM)</MpCheckbox>
      <MpCheckbox checked={accept} onValueChange={v => setAccept(v === true)}>Accept controlled updates</MpCheckbox>
      <p style={{ margin: 0 }}>Confirmation validates the current step. Changing a rule does not change the committed value.</p>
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
      <span role="status">Proposals: {proposals}</span>
    </MpSpace>
  );
}
