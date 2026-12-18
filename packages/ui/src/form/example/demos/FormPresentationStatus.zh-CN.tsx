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
          label="展示状态"
          feedback
          validateStatus={status}
          help="显式状态只控制外观，不改变实际校验结果。"
        >
          <MpInput placeholder="切换上方状态" />
        </MpFormItem>
      </MpForm>
    </div>
  );
}
