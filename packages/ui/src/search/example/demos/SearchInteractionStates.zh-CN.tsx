import { useState } from "react";

export default function SearchInteractionStates() {
  const [submitted, setSubmitted] = useState("");
  const [state, setState] = useState("normal");
  return (
    <div>
      <label>
        字段状态
        <select value={state} onChange={event => setState(event.target.value)}>
          <option value="normal">可编辑</option>
          <option value="disabled">禁用</option>
          <option value="readonly">只读</option>
          <option value="reading">阅读</option>
        </select>
      </label>
      <MpSearch ariaLabel="资源关键词" readPretty={state === "reading"}
        disabled={state === "disabled"} readOnly={state === "readonly"} defaultValue="设备 B"
        renderRead={({ text }) => <strong>当前关键词: {text || "—"}</strong>}
        searchButton buttonText="查询" onSearch={result => setSubmitted(result.modelValue ?? "")} />
      <output aria-live="polite">{submitted || "—"}</output>
    </div>
  );
}
