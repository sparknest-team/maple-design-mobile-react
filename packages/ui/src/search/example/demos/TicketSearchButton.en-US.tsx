import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function TicketSearchButton() {
  const [submitted, setSubmitted] = useState("");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpSearch label="Ticket records" searchButton buttonText="Find tickets"
          buttonProps={{ variant: "outline" }}
          onSearch={result => setSubmitted(result.modelValue ?? "")} />
        <output aria-live="polite">{submitted || "—"}</output>
      </div>
    </MpLocaleProvider>
  );
}
