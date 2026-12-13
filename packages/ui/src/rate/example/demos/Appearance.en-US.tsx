import { useState } from "react";

const sizes = ["18px", "24px", "30px"] as const;
const statuses = ["default", "primary", "secondary", "tertiary", "info", "success", "warning", "danger"] as const;

export default function Appearance() {
  const [size, setSize] = useState<(typeof sizes)[number]>("24px");
  const [status, setStatus] = useState<(typeof statuses)[number]>("warning");
  const [axis, setAxis] = useState("status");
  const [value, setValue] = useState<number | null>(3.5);
  const samples =
    axis === "size"
      ? sizes.map((sample) => ({ label: sample, size: sample, status }))
      : statuses.map((sample) => ({ label: sample, size, status: sample }));

  return (
    <MpSpace direction="column" size={16}>
      <MpForm layout="vertical">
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
        <MpFormItem layout="vertical" size="sm" label="status">
          <MpRadioGroup
            aria-label="status"
            variant="enclosed"
            size="sm"
            options={[...statuses]}
            value={status}
            onValueChange={(next) => setStatus(next as typeof status)}
          />
        </MpFormItem>
      </MpForm>
      <p>Compare one dimension while keeping the other settings and content identical. Input specimens share the same value.</p>
      <MpRadioGroup
        aria-label="Compare configuration"
        options={["size", "status"]}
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
                  backgroundColor: "rgba(142, 150, 170, 0.14)", color: "inherit",
                }}
              >
                {`${axis}=${sample.label}`}
              </code>
            </p>
            <MpRate aria-label={axis + "=" + sample.label} allowHalf size={sample.size} status={sample.status} value={value} onValueChange={setValue} />
          </section>
        ))}
      </div>
    </MpSpace>
  );
}
