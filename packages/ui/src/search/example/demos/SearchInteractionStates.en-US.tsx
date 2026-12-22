import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

export default function SearchInteractionStates() {
  const [submitted, setSubmitted] = useState("");
  const [state, setState] = useState("normal");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpRadio.Group
          variant="enclosed"
          size="sm"
          aria-label="Field state"
          value={state}
          options={[
            { label: "Editable", value: "normal" },
            { label: "Disabled", value: "disabled" },
            { label: "Read-only", value: "readonly" },
            { label: "Reading", value: "reading" },
          ]}
          onValueChange={next => {
            if (typeof next === "string") setState(next);
          }}
        />
        <MpSearch ariaLabel="Resource keyword" readPretty={state === "reading"}
          disabled={state === "disabled"} readOnly={state === "readonly"} defaultValue="Device B"
          renderRead={({ text }) => <strong>Current keyword: {text || "—"}</strong>}
          searchButton buttonText="Search" onSearch={result => setSubmitted(result.modelValue ?? "")} />
        <output aria-live="polite">{submitted || "—"}</output>
      </div>
    </MpLocaleProvider>
  );
}
