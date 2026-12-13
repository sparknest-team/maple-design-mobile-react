import { useState } from "react";

const statuses = ["default", "primary", "info", "success", "warning", "danger"] as const;
const sizes = ["xs", "md"] as const;

export default function TooltipAppearance() {
  const [status, setStatus] = useState<(typeof statuses)[number]>("default");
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
          <MpSelect
            aria-label="status"
            clearable={false}
            options={statuses.map(value => ({ label: value, value }))}
            value={status}
            onValueChange={next => setStatus(next as typeof status)}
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
      <p>选择一个对比维度；其他配置和内容保持一致。输入类示例共享同一个值，便于比较外观。</p>
      <MpRadioGroup
        aria-label="对比配置"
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
            <MpTooltip content="Tooltip" status={sample.status} size={sample.size}>
              <MpButton>默认</MpButton>
            </MpTooltip>
          </section>
        ))}
      </div>
    </MpSpace>
  );
}
