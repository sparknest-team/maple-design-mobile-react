import { useState } from "react";
import type { MentionOptions } from "@maple-design/ui-react/mention";

const people = [
  { value: "lin", label: "陈琳" },
  { value: "ada", label: "艾达" },
  { value: "bob", label: "鲍勃" },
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
    <div style={{ display: "grid", gap: 8 }}>
      <MpMention options={people} aria-label="本地候选"
        placeholder="输入 @lin 或姓名" />
      <MpMention options={searchPeople} minSearchLength={1} searchDelay={120}
        aria-label="远程候选" placeholder="先输入 @a，再输入 @bob"
        onSearch={query => setQuery(query)} />
      <output aria-live="polite">{query}</output>
    </div>
  );
}
