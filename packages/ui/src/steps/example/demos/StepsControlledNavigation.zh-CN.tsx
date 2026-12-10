import { useState } from "react";
import type { StepStatus } from "@maple-design/ui-react/steps";

const statuses: StepStatus[] = ["wait", "process", "finish", "error"];

export default function StepsControlledNavigation() {
  const [current, setCurrent] = useState(1);
  const [status, setStatus] = useState<StepStatus>("process");
  return (
    <>
      <MpRadioGroup
        aria-label="当前步骤状态"
        style={{ marginBottom: 16 }}
        options={statuses}
        value={status}
        onValueChange={(value) => setStatus(value as StepStatus)}
      />
      <MpSteps
        aria-label="订单步骤"
        modelValue={current}
        status={status}
        contentPlacement="bottom"
        changeable
        onValueChange={setCurrent}
      >
        <MpSteps.Step title="步骤1" description="这是描述信息" />
        <MpSteps.Step title="步骤2" description="这是描述信息" />
        <MpSteps.Step title="步骤3" description="这是描述信息" />
        <MpSteps.Step title="步骤4" description="这是描述信息" />
      </MpSteps>
    </>
  );
}
