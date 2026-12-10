import { useState } from "react";
const fallbackFont = { color: "#be123c" };
const localImage =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="48"><rect width="160" height="48" rx="8" fill="#0284c7"/><circle cx="80" cy="24" r="14" fill="white"/></svg>',
  );
export default function WatermarkFallback() {
  const [failed, setFailed] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const image = failed
    ? "data:image/png;base64,invalid-local-image"
    : localImage;
  return (
    <section>
      <MpCheckbox
        checked={failed}
        onValueChange={(next) => setFailed(next === true)}
        editMode="direct"
      >
        Fail local image / Fail local image
      </MpCheckbox>
      <MpButton
        htmlType="button"
        disabled={!failed}
        onClick={() => setFailed(false)}
      >
        Restore image / Restore image
      </MpButton>
      <MpWatermark
        content="FALLBACK 201"
        image={image}
        width={160}
        height={48}
        font={fallbackFont}
        onError={({ source }) => setErrors((list) => [...list, source])}
        style={{ background: "white" }}
      >
        <div style={{ height: "240px" }} />
      </MpWatermark>
      <p role="status">
        Mode: {failed ? "failure" : "image"} · Errors: {errors.join(",") || "-"}
      </p>
    </section>
  );
}
