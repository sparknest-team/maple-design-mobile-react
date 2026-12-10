import { useState } from "react";
import type { MentionOptions } from "@maple-design/ui-react/mention";
import { enUS } from "@maple-design/ui-react/locale";

const people = [
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];

const searchPeople: MentionOptions = (query, { signal }) => new Promise((resolve, reject) => {
  signal.throwIfAborted();
  const timer = window.setTimeout(() => {
    signal.removeEventListener("abort", abort);
    const keyword = query.toLowerCase();
    resolve(people.filter(person => person.value.includes(keyword) || person.label.toLowerCase().includes(keyword)));
  }, 180);
  function abort() {
    window.clearTimeout(timer);
    reject(signal.reason);
  }
  signal.addEventListener("abort", abort, { once: true });
});

export default function ReopenMentionSearch() {
  const [message, setMessage] = useState<string | null>(null);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 8 }}>
        <p>Type @bo to search for Bob. Cancel and reopen the editor, then type @ to see both people again.</p>
        <MpMention editMode="popup" atomic aria-label="Notify teammates"
          options={searchPeople} value={message} onValueChange={setMessage} />
        <output aria-live="polite">{message ?? ""}</output>
      </div>
    </MpLocaleProvider>
  );
}
