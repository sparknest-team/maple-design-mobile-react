import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const fields = [
  { value: "summary", label: "Title", placeholder: "Enter ticket title" },
  { value: "key", label: "Ticket ID", placeholder: "Enter ticket ID" },
];

export default function TicketSearchFields() {
  const [submitted, setSubmitted] = useState("");
  const [model, setModel] = useState<Record<string, unknown>>({});
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpSearch aria-label="Ticket keyword" fields={fields} model={model} onModelChange={setModel}
          searchButton buttonText="Find" onSearch={result => {
            const label = fields.find(field => field.value === result.modelField)?.label;
            setSubmitted([label, result.modelValue].filter(Boolean).join(" · "));
          }} />
        <output aria-live="polite">{submitted || "—"}</output>
      </div>
    </MpLocaleProvider>
  );
}
