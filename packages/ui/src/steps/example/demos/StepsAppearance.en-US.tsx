import { useState } from "react";

const statuses = ["wait", "process", "finish", "error"] as const;
const sizes = ["sm", "md"] as const;

export default function StepsAppearance() {
  const [status, setStatus] = useState<(typeof statuses)[number]>("wait");
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [axis, setAxis] = useState("status");
  const samples =
    axis === "status"
      ? statuses.map((sample) => ({ label: sample, status: sample, size }))
      : sizes.map((sample) => ({ label: sample, status, size: sample }));

  return (
    <MpSpace direction="column" size={16}>
      <MpForm layout="vertical">
        <MpFormItem layout="vertical" size="sm" label="status">
          <MpRadioGroup
            aria-label="status"
            variant="enclosed"
            size="sm"
            options={[...statuses]}
            value={status}
            onValueChange={(value) => setStatus(value as typeof status)}
          />
        </MpFormItem>
        <MpFormItem layout="vertical" size="sm" label="size">
          <MpRadioGroup
            aria-label="size"
            variant="enclosed"
            size="sm"
            options={[...sizes]}
            value={size}
            onValueChange={(next) => setSize(next as typeof size)}
          />
        </MpFormItem>
      </MpForm>
      <p>
        Compare one dimension while keeping the other settings and content identical. Input
        specimens share the same value.
      </p>
      <MpRadioGroup
        aria-label="Compare configuration"
        options={["status", "size"]}
        value={axis}
        onValueChange={(next) => setAxis(String(next))}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
          gap: 20,
          minWidth: 0,
          maxWidth: "100%",
        }}
      >
        {samples.map((sample) => (
          <section key={axis + sample.label} style={{ minWidth: 0, margin: 0 }}>
            <p style={{ margin: "0 0 8px", color: "inherit" }}>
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
                {`${axis}=${sample.label}`}
              </code>
            </p>
            <MpSteps
              modelValue={2}
              contentPlacement="bottom"
              status={sample.status}
              size={sample.size}
            >
              <MpSteps.Step title="Step 1" />
              <MpSteps.Step title="Step 2" />
              <MpSteps.Step title="Step 3" />
            </MpSteps>
          </section>
        ))}
      </div>
    </MpSpace>
  );
}
