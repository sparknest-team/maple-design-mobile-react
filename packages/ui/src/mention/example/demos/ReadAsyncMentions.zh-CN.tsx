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

export default function ReadAsyncMentions() {
  const [reading, setReading] = useState(false);
  const [message, setMessage] = useState<string | null>("@[lin] ");
  return (
    <MpSpace direction="column" size={12}>
      <MpCheckbox checked={reading} onValueChange={next => setReading(next === true)}>
        阅读模式
      </MpCheckbox>
      <MpMention type="textarea" atomic aria-label="交接留言" options={searchPeople}
        minSearchLength={1} value={message} onValueChange={setMessage} readPretty={reading}
        fallbackOption={id => id === "lin" ? { label: "陈琳" } : undefined} />
      <output aria-live="polite">{message}</output>
    </MpSpace>
  );
}
