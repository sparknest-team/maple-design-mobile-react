import { useState } from "react";

const fields = [
  { value: "name", label: "站名" },
  { value: "code", label: "站点编号", placeholder: "输入编号" },
];

export default function FindStopByField() {
  const [model, setModel] = useState<Record<string, unknown>>({});
  const [summary, setSummary] = useState("");
  return <section>
    <MpSearch ariaLabel="查找站点" fields={fields} model={model} onModelChange={setModel}
      searchButton buttonText="查找"
      onSearch={result => {
        const field = fields.find(item => item.value === result.modelField);
        setSummary([field?.label, result.modelValue].filter(Boolean).join(" · "));
      }}/>
    <output aria-label="搜索结果">{summary}</output>
  </section>;
}
