import { useState } from "react";

const people = [
  { value: "ada", label: "Ada Lovelace" },
  { value: "adam", label: "Adam Green" },
];

async function loadPeople(query: string, { signal }: { signal: AbortSignal }) {
  const keyword = query.toLowerCase();
  const matches = people.filter(person => person.label.toLowerCase().includes(keyword));
  await new Promise<void>(resolve => window.setTimeout(resolve, 200));
  signal.throwIfAborted();
  return matches;
}

export default function SearchLength() {
  const [minimum, setMinimum] = useState(4);
  const [searches, setSearches] = useState(0);

  return (
    <MpSpace direction="column" style={{ width: "100%" }} size={8}>
      <p style={{ margin: 0 }}>Type Ada, then choose a shorter minimum to load matches while keeping focus in the input.</p>
      <MpSpace role="group" aria-label="Minimum search length" size={8}>
        {[2, 3, 4].map(length => (
          <MpButton
            key={length}
            size="sm"
            variant={length === minimum ? "default" : "outline"}
            status={length === minimum ? "primary" : "default"}
            aria-pressed={length === minimum}
            onMouseDown={event => event.preventDefault()}
            onClick={() => setMinimum(length)}
          >
            {length}
          </MpButton>
        ))}
      </MpSpace>
      <MpInputTag
        editMode="direct"
        aria-label="Member directory"
        minSearchLength={minimum}
        searchDelay={100}
        options={loadPeople}
        onSearch={() => setSearches(current => current + 1)}
      />
      <output>Search events: {searches}</output>
    </MpSpace>
  );
}
