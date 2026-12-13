import { useState } from "react";

const choices = {
  variant: ["default", "standard", "text", "outline", "tonal"],
  status: ["default", "info", "success", "warning", "danger"],
} as const;

export default function AlertAppearanceDemo() {
  const [variant, setVariant] =
    useState<(typeof choices.variant)[number]>("tonal");
  const [status, setStatus] = useState<(typeof choices.status)[number]>("info");
  const [axis, setAxis] = useState<keyof typeof choices>("variant");
  return (
    <MpSpace direction="column" size={16}>
      <MpForm layout="vertical">
        <MpFormItem layout="vertical" size="sm" label="变体">
          <MpRadioGroup
            aria-label="变体"
            variant="enclosed"
            size="sm"
            options={["default", "text", "tonal", "outline", "standard"]}
            value={variant}
            onValueChange={(next) => setVariant(next as typeof variant)}
          />
        </MpFormItem>
        <MpFormItem layout="vertical" size="sm" label="状态">
          <MpRadioGroup
            aria-label="状态"
            variant="enclosed"
            size="sm"
            options={[...choices.status]}
            value={status}
            onValueChange={(next) => setStatus(next as typeof status)}
          />
        </MpFormItem>
      </MpForm>
      <p>选择一个维度，对比不同变体或状态。</p>
      <MpRadioGroup
        aria-label="对比配置"
        value={axis}
        options={Object.keys(choices)}
        onValueChange={(next) => setAxis(next as keyof typeof choices)}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
          gap: 20,
          minWidth: 0,
          maxWidth: "100%",
        }}
      >
        {choices[axis].map((sample) => {
          const appearance = { variant, status, [axis]: sample };
          return (
            <section key={axis + sample} style={{ minWidth: 0 }}>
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
                  {`${axis}=${sample}`}
                </code>
              </p>
              <MpAlert title="傲慢与偏见" {...appearance} />
            </section>
          );
        })}
      </div>
    </MpSpace>
  );
}
