import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function SearchLoadingFeedback() {
  const [submitted, setSubmitted] = useState("");
  const [loading, setLoading] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpCheckbox checked={loading} onValueChange={next => setLoading(next === true)}>
          Show loading state
        </MpCheckbox>
        <MpSearch label="Ticket keyword" searchButton buttonText="Find" loading={loading}
          onSearch={result => setSubmitted(result.modelValue ?? "")} />
        <output aria-live="polite">{submitted || "—"}</output>
      </div>
    </MpLocaleProvider>
  );
}
