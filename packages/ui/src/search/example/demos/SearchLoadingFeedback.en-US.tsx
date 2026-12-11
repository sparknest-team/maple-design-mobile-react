import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function SearchLoadingFeedback() {
  const [submitted, setSubmitted] = useState("");
  const [loading, setLoading] = useState(false);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <label>
          <input type="checkbox" checked={loading} onChange={event => setLoading(event.target.checked)} />
          Show loading state
        </label>
        <MpSearch label="Ticket keyword" searchButton buttonText="Find" loading={loading}
          onSearch={result => setSubmitted(result.modelValue ?? "")} />
        <output aria-live="polite">{submitted || "—"}</output>
      </div>
    </MpLocaleProvider>
  );
}
