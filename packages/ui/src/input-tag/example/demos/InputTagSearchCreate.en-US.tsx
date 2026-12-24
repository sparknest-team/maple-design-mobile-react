import { useState } from "react";
import type { InputTagValue } from "@maple-design/ui-react/input-tag";

const people = [
  { value: "alice", label: "Alice · Design" },
  { value: "alan", label: "Alan · Product" },
  { value: "bob", label: "Bob · Development" },
];

export default function InputTagSearchCreate() {
  const [tags, setTags] = useState<InputTagValue>([]);
  const [singleTag, setSingleTag] = useState<InputTagValue>(null);
  const [error, setError] = useState("");

  async function searchPeople(query: string, { signal }: { signal: AbortSignal }) {
    await new Promise<void>((resolve, reject) => {
      const cancel = () => {
        clearTimeout(timer);
        reject(new DOMException("Aborted", "AbortError"));
      };
      const timer = setTimeout(() => {
        signal.removeEventListener("abort", cancel);
        resolve();
      }, 350);
      if (signal.aborted) {
        cancel();
      } else {
        signal.addEventListener("abort", cancel, { once: true });
      }
    });
    setError("");
    return people.filter((person) => person.value.includes(query.toLowerCase()));
  }

  return (
    <MpSpace direction="column" style={{ width: "100%" }} size={12}>
      <p style={{ margin: 0 }}>
        Type or paste at least two characters. Choose an "al" result, or type "bob" to commit the only result.
      </p>
      <MpInputTag
        value={tags}
        onValueChange={setTags}
        options={searchPeople}
        minSearchLength={2}
        searchDelay={250}
        autoCommitSingle
        uniqueValue
        placeholder="Search accounts"
        aria-label="Search accounts"
        onLoadError={() => setError("Search failed")}
      />
      {error && (
        <p role="alert" style={{ margin: 0 }}>
          {error}
        </p>
      )}
      <p style={{ margin: 0 }}>Saved IDs: {JSON.stringify(tags)}</p>
      <p style={{ margin: 0 }}>Selecting an account replaces the previous value. Press Enter to save an unmatched entry.</p>
      <MpInputTag
        value={singleTag}
        onValueChange={setSingleTag}
        multiple={false}
        options={searchPeople}
        minSearchLength={2}
        searchDelay={250}
        autoCommitSingle
        placeholder="Single account"
        aria-label="Single account"
      />
      <p style={{ margin: 0 }}>Single ID: {JSON.stringify(singleTag)}</p>
    </MpSpace>
  );
}
