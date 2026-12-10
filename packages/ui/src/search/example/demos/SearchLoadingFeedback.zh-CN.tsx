import { useState } from "react";

export default function SearchLoadingFeedback() {
  const [submitted, setSubmitted] = useState("");
  const [loading, setLoading] = useState(false);
  return (
    <div>
      <label>
        <input type="checkbox" checked={loading} onChange={event => setLoading(event.target.checked)} />
        显示加载状态
      </label>
      <MpSearch label="工单关键词" searchButton buttonText="查找" loading={loading}
        onSearch={result => setSubmitted(result.modelValue ?? "")} />
      <output aria-live="polite">{submitted || "—"}</output>
    </div>
  );
}
