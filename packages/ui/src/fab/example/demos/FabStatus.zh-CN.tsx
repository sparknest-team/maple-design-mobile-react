import { useState } from "react";

const options = [
  { value: "default", label: "默认" },
  { value: "primary", label: "主要" },
  { value: "info", label: "信息" },
  { value: "success", label: "成功" },
  { value: "warning", label: "警告" },
  { value: "danger", label: "危险" },
] as const;

export default function FabStatus() {
  const [status, setStatus] = useState<(typeof options)[number]["value"]>("primary");
  return (
    <>
      <MpRadioGroup
        aria-label="主题色"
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
