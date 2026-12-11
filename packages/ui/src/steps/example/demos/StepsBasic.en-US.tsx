import { useState } from "react";
import type { StepStatus } from "@maple-design/ui-react/steps";

const statuses: StepStatus[] = ["wait", "process", "finish", "error"];

export default function StepsBasic() {
  const [status, setStatus] = useState<StepStatus>("process");
  return (
    <>
      <MpRadioGroup
        aria-label="Current step status"
        editMode="direct"
        style={{ marginBottom: 16 }}
        options={statuses}
        value={status}
        onValueChange={(value) => setStatus(value as StepStatus)}
      />
      <MpSteps aria-label="Order steps" modelValue={1} status={status} contentPlacement="bottom">
        <MpSteps.Step title="Step 1" />
        <MpSteps.Step title="Step 2" />
        <MpSteps.Step title="Step 3" />
        <MpSteps.Step title="Step 4" />
      </MpSteps>
    </>
  );
}
