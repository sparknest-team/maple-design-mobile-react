import { useState } from "react";

const listTypes = ["text", "picture", "picture-card"] as const;
const statuses = ["default", "primary", "secondary", "tertiary", "info", "success", "warning", "danger"] as const;
const sampleUrl = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#e0e7ff"/><circle cx="88" cy="24" r="10" fill="#fbbf24"/><path d="M0 80L40 28L75 68L95 44L120 80Z" fill="#6750a4"/></svg>');
const initialFiles = [
  {
    uid: "sample-1",
    name: "preview.svg",
    type: "image/svg+xml",
    url: sampleUrl,
    status: "success" as const,
    percent: 100,
  },
];

export default function Appearance() {
  const [listType, setListType] = useState<(typeof listTypes)[number]>("picture");
  const [status, setStatus] = useState<(typeof statuses)[number]>("default");
  const [axis, setAxis] = useState("status");

  const samples =
    axis === "listType"
      ? listTypes.map((sample) => ({ label: sample, listType: sample, status }))
      : statuses.map((sample) => ({ label: sample, listType, status: sample }));

  return (
    <MpSpace direction="column" size={16}>
      <MpForm layout="vertical">
        <MpFormItem layout="vertical" size="sm" label="listType">
          <MpRadioGroup
            aria-label="listType"
            variant="enclosed"
            size="sm"
            options={[...listTypes]}
            value={listType}
            onValueChange={(next) => setListType(next as typeof listType)}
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
        options={["listType", "status"]}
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
            <MpUpload aria-label={axis + "=" + sample.label} defaultValue={initialFiles} autoUpload={false} listType={sample.listType} status={sample.status} />
          </section>
        ))}
      </div>
    </MpSpace>
  );
}
