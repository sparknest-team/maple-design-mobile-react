import { useState } from "react";
import type { StepStatus } from "@maple-design/ui-react/steps";

const statuses: StepStatus[] = ["wait", "process", "finish", "error"];

export default function StepsBasic() {
  const [status, setStatus] = useState<StepStatus>("process");
  return (
    <>
      <MpRadioGroup
        aria-label="当前步骤状态"
        editMode="direct"
        style={{ marginBottom: 16 }}
        options={statuses}
        value={status}
        onValueChange={(value) => setStatus(value as StepStatus)}
      />
      <MpSteps aria-label="订单步骤" modelValue={1} status={status} contentPlacement="bottom">
        <MpSteps.Step title="步骤1" />
        <MpSteps.Step title="步骤2" />
        <MpSteps.Step title="步骤3" />
        <MpSteps.Step title="步骤4" />
      </MpSteps>
    </>
  );
}
