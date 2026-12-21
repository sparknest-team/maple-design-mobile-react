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
      <MpSteps aria-label="发布步骤" modelValue={2} status={status}>
        <MpSteps.Step title="提交申请" />
        <MpSteps.Step title="安全复核" />
        <MpSteps.Step title="发布生效" />
      </MpSteps>
    </>
  );
}
