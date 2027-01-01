import { useState } from "react";
import type { StepStatus } from "@maple-design/ui-react/steps";

const statuses: StepStatus[] = ["wait", "process", "finish", "error"];

export default function StepsControlledNavigation() {
  const [current, setCurrent] = useState(0);
  const [status, setStatus] = useState<StepStatus>("process");
  return (
    <>
      <MpRadioGroup
        aria-label="Current step status"
        style={{ marginBottom: 16 }}
        options={statuses}
        value={status}
        onChange={(value) => setStatus(value as StepStatus)}
      />
      <MpSteps
        aria-label="Order steps"
        value={current}
        status={status}
        contentPlacement="bottom"
        changeable
        onChange={setCurrent}
      >
        <MpSteps.Step title="Step 1" description="Description" />
        <MpSteps.Step title="Step 2" description="Description" />
        <MpSteps.Step title="Step 3" description="Description" />
        <MpSteps.Step title="Step 4" description="Description" />
      </MpSteps>
    </>
  );
}
