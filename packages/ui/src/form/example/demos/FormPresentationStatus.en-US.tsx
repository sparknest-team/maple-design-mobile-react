import { useState } from "react";

type ValidateStatus = "success" | "warning" | "danger" | "validating";
const statuses: ValidateStatus[] = ["success", "warning", "danger", "validating"];

export default function FormPresentationStatus() {
  const [status, setStatus] = useState<ValidateStatus>("warning");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <MpSpace wrap>
        {statuses.map((item) => (
          <MpButton key={item} onClick={() => setStatus(item)}>
            {item}
          </MpButton>
        ))}
      </MpSpace>
      <MpForm layout="vertical">
        <MpFormItem
          label="Presentation status"
          feedback
          validateStatus={status}
          help="Explicit status controls presentation, not validation results."
        >
          <MpInput placeholder="Choose a status above" />
        </MpFormItem>
      </MpForm>
    </div>
  );
}
