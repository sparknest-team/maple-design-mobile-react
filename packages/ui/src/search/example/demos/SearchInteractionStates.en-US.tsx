import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function SearchInteractionStates() {
  const [submitted, setSubmitted] = useState("");
  const [state, setState] = useState("normal");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <label>
          Field state
          <select value={state} onChange={event => setState(event.target.value)}>
            <option value="normal">Editable</option>
            <option value="disabled">Disabled</option>
            <option value="readonly">Read-only</option>
            <option value="reading">Reading</option>
          </select>
        </label>
        <MpSearch ariaLabel="Resource keyword" readPretty={state === "reading"}
          disabled={state === "disabled"} readOnly={state === "readonly"} defaultValue="Device B"
          renderRead={({ text }) => <strong>Current keyword: {text || "—"}</strong>}
          searchButton buttonText="Search" onSearch={result => setSubmitted(result.modelValue ?? "")} />
        <output aria-live="polite">{submitted || "—"}</output>
      </div>
    </MpLocaleProvider>
  );
}
