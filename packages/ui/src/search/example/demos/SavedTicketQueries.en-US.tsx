import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

const initialHistory = ["Login failed", "Password reset"];

export default function SavedTicketQueries() {
  const [submitted, setSubmitted] = useState("");
  const [history, updateHistory] = useState(initialHistory);
  function setHistory(words: string[]) {
    updateHistory(words);
  }
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpSearch label="Search tickets" recentSearches={history} maxSearchHistoryCount={3}
          clearable searchButton buttonText="Find" onSearch={result => {
            setHistory(result.recentSearches);
            setSubmitted(result.modelValue ?? "");
          }} />
        <output aria-live="polite">{submitted || "—"}</output>
      </div>
    </MpLocaleProvider>
  );
}
