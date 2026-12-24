import { useState } from "react";

const variants = ["filled", "outline", "standard"] as const;
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const types = ["input", "textarea"] as const;
const statuses = [
  "default",
  "primary",
  "secondary",
  "tertiary",
  "info",
  "success",
  "warning",
  "danger",
] as const;
const options = [
  { value: "ada", label: "Ada" },
  { value: "bob", label: "Bob" },
];

export default function Appearance() {
  const [variant, setVariant] = useState<(typeof variants)[number]>("outline");
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [type, setType] = useState<(typeof types)[number]>("input");
  const [status, setStatus] = useState<(typeof statuses)[number]>("default");
  const [axis, setAxis] = useState("variant");
  const [value, setValue] = useState<string | null>("@Ada ");
  const samples =
    axis === "variant"
      ? variants.map((sample) => ({
          label: sample,
          variant: sample,
          size,
          type,
          status,
        }))
      : axis === "size"
        ? sizes.map((sample) => ({
            label: sample,
            variant,
            size: sample,
            type,
            status,
          }))
        : axis === "type"
          ? types.map((sample) => ({
              label: sample,
              variant,
              size,
              type: sample,
              status,
            }))
          : statuses.map((sample) => ({
              label: sample,
              variant,
              size,
              type,
              status: sample,
            }));

  return (
    <MpSpace direction="column" size={16}>
      <MpForm layout="vertical">
        <MpFormItem layout="vertical" size="sm" label="variant">
          <MpRadioGroup
            aria-label="variant"
            variant="enclosed"
            size="sm"
            options={[...variants]}
            value={variant}
            onValueChange={(next) => setVariant(next as typeof variant)}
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
        <MpFormItem layout="vertical" size="sm" label="type">
          <MpRadioGroup
            aria-label="type"
            variant="enclosed"
            size="sm"
            options={[...types]}
            value={type}
            onValueChange={(next) => setType(next as typeof type)}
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
      <p>
        Compare one dimension while keeping the other settings and content
        identical. Input specimens share the same value.
      </p>
      <MpRadioGroup
        aria-label="Compare configuration"
        options={["variant", "size", "type", "status"]}
        value={axis}
        onValueChange={(next) => setAxis(String(next))}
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
            <MpMention
              aria-label={`${axis}=${sample.label}`}
              options={options}
              placeholder="Type @ to mention"
              variant={sample.variant}
              size={sample.size}
              type={sample.type}
              status={sample.status}
              value={value ?? ""}
              onValueChange={setValue}
            />
          </section>
        ))}
      </div>
    </MpSpace>
  );
}
