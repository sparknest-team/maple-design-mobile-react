import { useState } from "react";
import type { StepStatus } from "@maple-design/ui-react/steps";

const statuses: StepStatus[] = ["wait", "process", "finish", "error"];

const types = ["default", "arrow", "dot", "navigation"] as const;

export default function StepsDemo() {
  const [current, setCurrent] = useState(2);
  const [status, setStatus] = useState<StepStatus>("process");
  return (
    <section>
      <MpFormItem layout="vertical" size="sm" label="Current step">
        <MpRadioGroup
          aria-label="Current step"
          value={current}
          variant="enclosed"
          size="sm"
          options={[1, 2, 3].map((value) => ({ label: String(value), value }))}
          onValueChange={(value) => setCurrent(Number(value))}
        />
      </MpFormItem>
      <MpFormItem layout="vertical" size="sm" label="Status">
        <MpRadioGroup
          aria-label="Step status"
          options={statuses}
          value={status}
          onValueChange={(value) => setStatus(value as StepStatus)}
        />
      </MpFormItem>
      <p>Click a step to compare the same progress.</p>
      {types.map((type) => (
        <section key={type} data-step-type={type}>
          <p>
            <code
              style={{
                fontFamily:
                  'ui-monospace, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                fontSize: "0.875em",
                padding: "3px 6px",
                borderRadius: 4,
                backgroundColor: "rgba(142, 150, 170, 0.14)",
                color: "inherit",
              }}
            >
              {type}
            </code>
          </p>
          <MpSteps
            modelValue={current}
            onValueChange={setCurrent}
            type={type}
            status={status}
            changeable
          >
            <MpSteps.Step title="Submit" description="Details" />
            <MpSteps.Step title="Review" description="Review" />
            <MpSteps.Step title="Done" description="Complete" />
          </MpSteps>
        </section>
      ))}
    </section>
  );
}
