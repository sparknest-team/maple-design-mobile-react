import { useState } from "react";

const fields = [
  { value: "summary", label: "标题", placeholder: "输入工单标题" },
  { value: "key", label: "编号", placeholder: "输入工单编号" },
];

export default function TicketSearchFields() {
  const [submitted, setSubmitted] = useState("");
  const [model, setModel] = useState<Record<string, unknown>>({});
  return (
    <div>
      <MpSearch aria-label="工单关键词" fields={fields} model={model} onModelChange={setModel}
        searchButton buttonText="查找" onSearch={result => {
          const label = fields.find(field => field.value === result.modelField)?.label;
          setSubmitted([label, result.modelValue].filter(Boolean).join(" · "));
        }} />
      <output aria-live="polite">{submitted || "—"}</output>
    </div>
  );
}
