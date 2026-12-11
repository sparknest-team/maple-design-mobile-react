import { useState } from "react";

export default function KeywordSearch() {
  const [submitted, setSubmitted] = useState("");
  return (
    <div>
      <MpSearch label="工单关键词" clearable
        placeholder="输入关键词并按回车"
        onSearch={result => setSubmitted(result.modelValue ?? "")} />
      <output aria-live="polite">{submitted || "—"}</output>
    </div>
  );
}
