import { useState } from "react";
import type { InputTagValue } from "@maple-design/ui-react/input-tag";

const people = [{ value: "ada", label: "Ada Lovelace" }];

async function loadPeople(query: string, { signal }: { signal: AbortSignal }) {
  signal.throwIfAborted();
  const keyword = query.toLowerCase();
  if (keyword === "offline") {
    throw new Error("The member directory is unavailable. Try a different search.");
  }
  return people.filter(person => person.label.toLowerCase().includes(keyword));
}

export default function SearchRecovery() {
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<InputTagValue>([]);
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <p>Type offline to see the error, then type Ada and select the returned member.</p>
      <MpInputTag editMode="direct" aria-label="Member search" options={loadPeople} searchDelay={150}
        value={selected} onValueChange={setSelected}
        onSearch={() => setError("")}
        onLoadError={reason => setError(reason instanceof Error ? reason.message : String(reason))} />
      {error && <p role="alert">{error}</p>}
      <output>{Array.isArray(selected) ? selected.join(", ") : String(selected ?? "")}</output>
    </div>
  );
}
