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
        onChange={(value) => setStatus(value as StepStatus)}
      />
      <MpSteps aria-label="Release steps" value={1} status={status}>
        <MpSteps.Step title="Submit" />
        <MpSteps.Step title="Review" />
        <MpSteps.Step title="Publish" />
      </MpSteps>
    </>
  );
}
