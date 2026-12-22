import { useState } from "react";

const editModes = ["direct", "popup"] as const;
const variants = ["filled", "outline", "standard"] as const;
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const statuses = ["default", "primary", "secondary", "tertiary", "info", "success", "warning", "danger"] as const;

export default function Appearance() {
  const [editMode, setEditMode] = useState<(typeof editModes)[number]>("direct");
  const [variant, setVariant] = useState<(typeof variants)[number]>("filled");
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [status, setStatus] = useState<(typeof statuses)[number]>("default");
  const [axis, setAxis] = useState("variant");
  const [value, setValue] = useState(["2026-10-23", "2026-10-25"]);
  const samples =
    axis === "editMode"
      ? editModes.map((sample) => ({ label: sample, editMode: sample, variant, size, status }))
      : axis === "variant"
      ? variants.map((sample) => ({ label: sample, editMode, variant: sample, size, status }))
      : axis === "size"
      ? sizes.map((sample) => ({ label: sample, editMode, variant, size: sample, status }))
      : statuses.map((sample) => ({ label: sample, editMode, variant, size, status: sample }));

  return (
    <MpSpace direction="column" size={16}>
      <MpForm layout="vertical">
        <MpFormItem layout="vertical" size="sm" label="editMode">
          <MpRadioGroup
            aria-label="editMode"
            variant="enclosed"
            size="sm"
            options={[...editModes]}
            value={editMode}
            onValueChange={(next) => setEditMode(next as typeof editMode)}
          />
        </MpFormItem>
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
        options={["variant", "size", "status", "editMode"]}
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
            <MpDateRange aria-label={axis + "=" + sample.label} editMode={sample.editMode} variant={sample.variant} size={sample.size} status={sample.status} valueFormat="YYYY-MM-DD" value={value} onValueChange={(next) => setValue(Array.isArray(next) ? next.map((item) => (typeof item === "string" ? item : "")) : [])} />
          </section>
        ))}
      </div>
    </MpSpace>
  );
}
