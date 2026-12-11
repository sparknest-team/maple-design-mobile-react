import { useState } from "react";

const fields = [
  { value: "name", label: "Stop name" },
  { value: "code", label: "Stop code", placeholder: "Enter code" },
];

export default function FindStopByField() {
  const [model, setModel] = useState<Record<string, unknown>>({});
  const [summary, setSummary] = useState("");
  return <section>
    <MpSearch ariaLabel="Find a stop" fields={fields} model={model} onModelChange={setModel}
      searchButton buttonText="Find"
      onSearch={result => {
        const field = fields.find(item => item.value === result.modelField);
        setSummary([field?.label, result.modelValue].filter(Boolean).join(" · "));
      }}/>
    <output aria-label="Search result">{summary}</output>
  </section>;
}
