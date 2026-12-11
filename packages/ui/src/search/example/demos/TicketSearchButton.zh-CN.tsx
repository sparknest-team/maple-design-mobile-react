import { useState } from "react";

export default function TicketSearchButton() {
  const [submitted, setSubmitted] = useState("");
  return (
    <div>
      <MpSearch label="工单记录" searchButton buttonText="查找工单"
        buttonProps={{ variant: "outline" }}
        onSearch={result => setSubmitted(result.modelValue ?? "")} />
      <output aria-live="polite">{submitted || "—"}</output>
    </div>
  );
}
