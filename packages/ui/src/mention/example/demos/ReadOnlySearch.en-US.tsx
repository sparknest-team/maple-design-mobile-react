import { useState } from "react";

const teammates = [{ value: "teammate-1", label: "Alice" }];

function search(query: string, { signal }: { signal: AbortSignal }): Promise<typeof teammates> {
  return new Promise(resolve => {
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", cancel);
      resolve(teammates.filter(option => option.label.toLowerCase().includes(query.toLowerCase())));
    }, 800);
    function cancel() {
      clearTimeout(timer);
      resolve([]);
    }
    signal.addEventListener("abort", cancel, { once: true });
  });
}

export default function ReadOnlySearch() {
  const [readOnly, setReadOnly] = useState(false);
  return (
    <MpMention
      aria-label="Remote teammate search"
      placeholder="Type @a to look up a teammate"
      options={search}
      minSearchLength={1}
      readOnly={readOnly}
      suffix={
        <span onMouseDown={event => event.preventDefault()} style={{ display: "inline-flex", alignItems: "center" }}>
          <MpCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>
            Read only
          </MpCheckbox>
        </span>
      }
    />
  );
}
