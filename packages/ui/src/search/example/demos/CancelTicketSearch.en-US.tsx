import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function CancelTicketSearch() {
  const [status, setStatus] = useState("");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpSearch label="Filter tickets" showAction actionText="Cancel" clearable
          onSearch={() => setStatus("Search submitted")}
          onCancel={() => setStatus("Canceled")} />
        <output aria-live="polite">{status}</output>
      </div>
    </MpLocaleProvider>
  );
}
