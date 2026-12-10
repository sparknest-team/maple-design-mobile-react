import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function KeywordSearch() {
  const [submitted, setSubmitted] = useState("");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpSearch label="Ticket keyword" clearable
          placeholder="Enter a keyword and press Enter"
          onSearch={result => setSubmitted(result.modelValue ?? "")} />
        <output aria-live="polite">{submitted || "—"}</output>
      </div>
    </MpLocaleProvider>
  );
}
