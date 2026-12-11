import { useCallback, useRef, useState } from "react";
import type { SelectInstance, SelectOptionsLoader } from "@maple-design/ui-react/select";

const stops = [
  { value: "A17", label: "Harbor" },
  { value: "B23", label: "Pier" },
];

export default function SelectSearchCancellation() {
  const select = useRef<SelectInstance>(null);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("A17");
  const [requests, setRequests] = useState<string[]>([]);
  const load = useCallback<SelectOptionsLoader>(async query => {
    setRequests(previous => [...previous, query]);
    const terms = query.toLowerCase();
    return stops.filter(stop => (stop.value + " " + stop.label).toLowerCase().includes(terms));
  }, []);

  return (
    <section aria-label="Cancel a queued search">
      <p>Type B23, close the options within 1.8 seconds, and retry the last request. The log shows which queries were sent.</p>
      <MpSelect ref={select} aria-label="Search shipping stops" value={value} onValueChange={next => setValue(typeof next === "string" ? next : "")} editMode="direct" options={load} filterable searchDelay={1800} showExtraOptions={false}
        open={open} onOpenChange={setOpen} />
      <button type="button" onClick={() => setOpen(false)}>Close options</button>{" "}
      <button type="button" onClick={() => void select.current?.refresh()}>Retry last request</button>
      <p role="status">Sent requests: {requests.map(query => query || "Initial list").join(" → ")}</p>
    </section>
  );
}
