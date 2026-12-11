import { useState } from "react";
import type { MentionOptions } from "@maple-design/ui-react/mention";
import { enUS } from "@maple-design/ui-react/locale";

const people = [
  { value: "lin", label: "Lin Chen" },
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];

const searchPeople: MentionOptions = (query, { signal }) => {
  signal.throwIfAborted();
  return new Promise((resolve, reject) => {
    const queryText = query.toLowerCase();
    const timer = window.setTimeout(() => {
      signal.removeEventListener("abort", abort);
      resolve(people.filter(person => person.value.includes(queryText) || person.label.toLowerCase().includes(queryText)));
    }, queryText === "a" ? 650 : 230);
    function abort() {
      window.clearTimeout(timer);
      reject(signal.reason);
    }
    signal.addEventListener("abort", abort, { once: true });
  });
};

export default function SearchMentionCandidates() {
  const [query, setQuery] = useState("");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 8 }}>
        <MpMention options={people} aria-label="Local candidates"
          placeholder="Type @lin or a name" />
        <MpMention options={searchPeople} minSearchLength={1} searchDelay={120}
          aria-label="Remote candidates" placeholder="Type @a, then @bob"
          onSearch={query => setQuery(query)} />
        <output aria-live="polite">{query}</output>
      </div>
    </MpLocaleProvider>
  );
}
