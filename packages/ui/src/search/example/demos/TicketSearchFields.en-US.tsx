import { useState } from "react";
import type { SearchResult } from "@maple-design/ui-react/search";

const fields = [
  { value: "name", label: "Device name", placeholder: "Enter name" },
  { value: "id", label: "Device ID", placeholder: "Enter ID" },
];

export default function TicketSearchFields() {
  const [field, setField] = useState("name");
  const [model, setModel] = useState<Record<string, unknown>>({
    name: "Device A",
    tenant: "demo",
  });
  const [accepted, setAccepted] = useState(true);
  const [history, setHistory] = useState(["Device A", "42"]);
  const [result, setResult] = useState<SearchResult>();

  function updateModel(proposal: Record<string, unknown>) {
    if (accepted) setModel(proposal);
  }
  function updateField(proposal: string) {
    if (accepted) setField(proposal);
  }
  function search(next: SearchResult) {
    setResult(next);
    setHistory(next.recentSearches);
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
        maxWidth: "100%",
      }}
    >
      <MpCheckbox
        checked={accepted}
        onValueChange={(next) => setAccepted(next === true)}
      >
        Accept updates (uncheck to demonstrate controlled rejection)
      </MpCheckbox>
      <MpSearch
        aria-label="Device query"
        model={model}
        field={field}
        fields={fields}
        recentSearches={history}
        editMode="direct"
        searchButton
        buttonText="Search"
        clearable
        onModelChange={updateModel}
        onFieldChange={updateField}
        onSearch={search}
      />
      <MpButton
        variant="text"
        onClick={() => setModel({ name: "External value", tenant: "demo" })}
      >
        Replace model externally
      </MpButton>
      <div>Accepted model: {JSON.stringify(model)}</div>
      {result && (
        <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
