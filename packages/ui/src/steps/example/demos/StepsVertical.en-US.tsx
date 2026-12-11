import { useState } from "react";
import type { StepStatus } from "@maple-design/ui-react/steps";

const statuses: StepStatus[] = ["wait", "process", "finish", "error"];

export default function StepsVertical() {
  const [current, setCurrent] = useState(1);
  const [status, setStatus] = useState<StepStatus>("process");
  return (
    <>
      <MpRadioGroup
        aria-label="Current step status"
        style={{ marginBottom: 16 }}
        options={statuses}
        value={status}
        onValueChange={(value) => setStatus(value as StepStatus)}
      />
      <MpSteps aria-label="Order steps" modelValue={current} status={status} orientation="vertical">
        <MpSteps.Step title="Step 1" />
        <MpSteps.Step title="Step 2" />
        <MpSteps.Step title="Step 3" />
        <MpSteps.Step title="Step 4" />
      </MpSteps>
      <MpButton
        status="primary"
        block
        onClick={() => setCurrent((value) => (value >= 4 ? 1 : value + 1))}
      >
        Next step
      </MpButton>
    </>
  );
}
