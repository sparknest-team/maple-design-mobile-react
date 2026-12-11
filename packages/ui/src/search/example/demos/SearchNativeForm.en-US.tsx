import { useId, useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function SearchNativeForm() {
  const [submitted, setSubmitted] = useState("");
  const formId = useId();
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <form id={formId} onSubmit={event => {
        event.preventDefault();
        const entries = new FormData(event.currentTarget).getAll("ticket");
        setSubmitted(entries.join(", "));
      }}>
        <MpSearch name="ticket" form={formId} label="Ticket keyword" defaultValue="R-218"
          recentSearches={["R-105", "R-218"]} editMode="popup" />
        <MpButton htmlType="submit">Submit form</MpButton>
        <output aria-live="polite">{submitted || "—"}</output>
      </form>
    </MpLocaleProvider>
  );
}
