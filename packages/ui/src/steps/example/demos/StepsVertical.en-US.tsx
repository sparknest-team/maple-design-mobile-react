import { useMemo, useState } from "react";
import type { StepStatus, StepsSize, StepsType } from "@maple-design/ui-react/steps";

export default function StepsVertical() {
  const [current, setCurrent] = useState(2);
  const [stepType, setStepType] = useState<StepsType>("default");
  const [stepSize, setStepSize] = useState<StepsSize>("md");
  const [status, setStatus] = useState<StepStatus>("process");

  const items = useMemo(
    () => [
      {
        title: "Submit Change Request",
        description: "10:15 · Liam submitted peak-tariff update for East Grid stations",
        detail: "Base tariff parameters, target station scope and historical baseline snapshot archived.",
      },
      {
        title: "Automated Policy Check",
        description:
          status === "error" && current === 2
            ? "Blocked: Overlapping time window detected on 2 stations"
            : "10:16 · Rule engine verified power caps and billing intervals",
        detail: "Validates kW thresholds, billing precision and contiguous time windows automatically.",
      },
      {
        title: "Regional Lead Approval",
        description: "Awaiting regional operations lead sign-off on revenue impact",
        detail: "Reviewers can approve, reject with comments or add a safety co-signer on mobile.",
      },
      {
        title: "Staged Edge Rollout",
        description: "Push policy to 42 online station gateways and log audit receipt",
        detail: "Canary batch of 5 stations verifies telemetry before full regional rollout.",
      },
    ],
    [current, status],
  );

  const activeItem = items[current - 1] ?? items[0];

  return (
    <MpSpace direction="column" block size="md">
      <MpSpace wrap size="xs">
        <MpRadioGroup
          aria-label="Node style"
          editMode="direct"
          variant="enclosed"
          size="sm"
          value={stepType}
          options={[
            { label: "Numbered", value: "default" },
            { label: "Timeline dot", value: "dot" },
          ]}
          onValueChange={(val) => setStepType(val as StepsType)}
        />
        <MpRadioGroup
          aria-label="Step size"
          editMode="direct"
          variant="enclosed"
          size="sm"
          value={stepSize}
          options={[
            { label: "Medium", value: "md" },
            { label: "Small", value: "sm" },
          ]}
          onValueChange={(val) => setStepSize(val as StepsSize)}
        />
      </MpSpace>

      <MpRadioGroup
        aria-label="Current step status"
        editMode="direct"
        variant="enclosed"
        size="sm"
        value={status}
        options={[
          { label: "Process", value: "process" },
          { label: "Error", value: "error" },
          { label: "Finish", value: "finish" },
        ]}
        onValueChange={(val) => setStatus(val as StepStatus)}
      />

      <MpCard>
        <MpSteps
          aria-label="Order steps"
          modelValue={current}
          orientation="vertical"
          changeable
          type={stepType}
          size={stepSize}
          status={status}
          onValueChange={setCurrent}
        >
          {items.map((item) => (
            <MpSteps.Step key={item.title} title={item.title} description={item.description} />
          ))}
        </MpSteps>
      </MpCard>

      <MpCard
        title={`Stage ${current} / ${items.length} · ${activeItem.title}`}
        description={activeItem.detail}
        titleAction={
          <MpTag
            size="sm"
            color={status === "error" ? "red" : status === "finish" ? "green" : "brand"}
          >
            {status}
          </MpTag>
        }
        footer={
          <MpSpace block>
            <MpButton
              variant="outline"
              disabled={current <= 1}
              onClick={() => setCurrent((v) => Math.max(1, v - 1))}
            >
              Previous
            </MpButton>
            <MpButton
              status="primary"
              variant="default"
              disabled={current >= items.length}
              onClick={() => setCurrent((v) => Math.min(items.length, v + 1))}
            >
              Next
            </MpButton>
          </MpSpace>
        }
      />
    </MpSpace>
  );
}
