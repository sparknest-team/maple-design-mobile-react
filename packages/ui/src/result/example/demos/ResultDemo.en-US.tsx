import { useState } from "react";
import { resultStatuses, type ResultStatus } from "@maple-design/ui-react/result";

const titles: Record<ResultStatus, string> = {
  "info": "Information",
  "success": "Saved",
  "warning": "Warning",
  "danger": "Failed",
  "question": "Confirmation required",
  "empty": "No results",
  "403": "Access denied",
  "404": "Page not found",
  "500": "Server error"
};

export default function ResultPreview() {
  const [status, setStatus] = useState<ResultStatus>("success");
  return <section>
    <MpSelect
      editMode="direct"
      clearable={false}
      aria-label="Result status"
      value={status}
      options={resultStatuses.map(value => ({ value, label: titles[value] }))}
      onValueChange={next => {
        if (typeof next === "string") setStatus(next as ResultStatus);
      }}
    />
    <MpResult status={status} title={titles[status]} imageSize={88}
      extra={<MpButton onClick={() => setStatus("success")}>Show saved result</MpButton>}/>
  </section>;
}
