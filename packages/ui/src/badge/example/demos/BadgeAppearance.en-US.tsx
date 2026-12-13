import { useState } from "react";

const choices = {
  variant: ["default", "outline", "tonal"],
  status: [
    "default",
    "primary",
    "secondary",
    "tertiary",
    "info",
    "success",
    "warning",
    "danger",
  ],
  size: ["xs", "sm", "md", "lg", "xl"],
} as const;

export default function BadgeAppearance() {
  const [variant, setVariant] =
    useState<(typeof choices.variant)[number]>("default");
  const [status, setStatus] =
    useState<(typeof choices.status)[number]>("default");
  const [size, setSize] = useState<(typeof choices.size)[number]>("md");
  const [axis, setAxis] = useState<keyof typeof choices>("variant");
  return (
    <MpSpace direction="column" size={16}>
      <MpForm layout="vertical">
        <MpFormItem layout="vertical" size="sm" label="variant">
          <MpRadioGroup
            aria-label="variant"
            variant="enclosed"
            size="sm"
            options={[...choices.variant]}
            value={variant}
            onValueChange={(next) => setVariant(next as typeof variant)}
          />
        </MpFormItem>
        <MpFormItem layout="vertical" size="sm" label="status">
          <MpSelect
            aria-label="status"
            clearable={false}
            options={[...choices.status]}
            value={status}
            onValueChange={(next) => setStatus(next as typeof status)}
          />
        </MpFormItem>
        <MpFormItem layout="vertical" size="sm" label="size">
          <MpRadioGroup
            aria-label="size"
            variant="enclosed"
            size="sm"
            options={[...choices.size]}
            value={size}
            onValueChange={(next) => setSize(next as typeof size)}
          />
        </MpFormItem>
      </MpForm>
      <p>
        Compare one dimension while keeping the other settings and content
        identical. Input specimens share the same value.
      </p>
      <MpRadioGroup
        aria-label="Compare configuration"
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
          const appearance = { variant, status, size, [axis]: sample };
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
              <MpBadge content={1000} {...appearance} />
            </section>
          );
        })}
      </div>
    </MpSpace>
  );
}
