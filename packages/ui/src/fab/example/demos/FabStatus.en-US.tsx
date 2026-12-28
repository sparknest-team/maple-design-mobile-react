import { useState } from "react";

const options = [
  { value: "default", label: "Default" },
  { value: "primary", label: "Primary" },
  { value: "info", label: "Information" },
  { value: "success", label: "Success" },
  { value: "warning", label: "Warning" },
  { value: "danger", label: "Danger" },
] as const;

export default function FabStatus() {
  const [status, setStatus] = useState<(typeof options)[number]["value"]>("primary");
  return (
    <>
      <MpRadioGroup
        aria-label="Status"
        options={[...options]}
        value={status}
        onValueChange={(value) => setStatus(value as typeof status)}
      />
      <div
        style={{
          position: "relative",
          minHeight: 120,
          overflow: "hidden",
          border: "1px dashed var(--mp-sys-color-border-default)",
          borderRadius: 8,
          marginTop: 16,
          boxSizing: "content-box",
        }}
      >
        <MpFab fixed={false} popupContainer={false} status={status} />
      </div>
    </>
  );
}
