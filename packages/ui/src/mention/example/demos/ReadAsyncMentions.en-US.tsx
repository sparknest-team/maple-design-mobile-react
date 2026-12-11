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

export default function ReadAsyncMentions() {
  const [reading, setReading] = useState(false);
  const [message, setMessage] = useState<string | null>("@[lin] ");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpSpace direction="column" size={12}>
        <MpCheckbox checked={reading} onValueChange={next => setReading(next === true)}>
          Reading mode
        </MpCheckbox>
        <MpMention type="textarea" atomic aria-label="Handover note" options={searchPeople}
          minSearchLength={1} value={message} onValueChange={setMessage} readPretty={reading}
          fallbackOption={id => id === "lin" ? { label: "Lin Chen" } : undefined} />
        <output aria-live="polite">{message}</output>
      </MpSpace>
    </MpLocaleProvider>
  );
}
