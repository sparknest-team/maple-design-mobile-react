import { useState } from "react";

const trackHeights = ["4px", "8px"] as const;
const statuses = ["default", "primary", "secondary", "tertiary", "info", "success", "warning", "danger"] as const;

export default function Appearance() {
  const [trackHeight, setTrackHeight] = useState<(typeof trackHeights)[number]>("4px");
  const [status, setStatus] = useState<(typeof statuses)[number]>("primary");
  const [axis, setAxis] = useState("status");
  const [value, setValue] = useState(40);
  const samples =
    axis === "trackHeight"
      ? trackHeights.map((sample) => ({ label: sample, trackHeight: sample, status }))
      : statuses.map((sample) => ({ label: sample, trackHeight, status: sample }));

  return (
    <MpSpace direction="column" size={16}>
      <MpForm layout="vertical">
        <MpFormItem layout="vertical" size="sm" label="trackHeight">
          <MpRadioGroup
            aria-label="trackHeight"
            variant="enclosed"
            size="sm"
            options={[...trackHeights]}
            value={trackHeight}
            onValueChange={(next) => setTrackHeight(next as typeof trackHeight)}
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
        options={["trackHeight", "status"]}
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
            <MpSlider aria-label={axis + "=" + sample.label} trackHeight={sample.trackHeight} status={sample.status} value={value} onValueChange={(next) => setValue(typeof next === "number" ? next : (next?.[0] ?? 0))} />
          </section>
        ))}
      </div>
    </MpSpace>
  );
}
