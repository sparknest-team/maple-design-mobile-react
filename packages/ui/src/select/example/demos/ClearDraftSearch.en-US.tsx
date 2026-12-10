import { useState } from "react";

const depots = [
  { value: "harbor", label: "Harbor" },
  { value: "reserved", label: "Reserved depot", disabled: true },
];

export default function ClearDraftSearch() {
  const [saved, setSaved] = useState(["harbor", "reserved"]);
  const [query, setQuery] = useState("");
  return (
    <section>
      <MpSelect editMode="popup" multiple needConfirm clearable emptyValue={null}
        aria-label="Pickup depots" filterable={{ retainInputValue: true }} options={depots}
        inputValue={query} onInputValueChange={setQuery} value={saved} onValueChange={next => setSaved(Array.isArray(next) ? next.filter(item => typeof item === "string") : [])} />
      <p>Search query <output aria-label="Search query">{query || "—"}</output></p>
      <p>Saved depots <output aria-label="Saved depots">{JSON.stringify(saved)}</output></p>
    </section>
  );
}
