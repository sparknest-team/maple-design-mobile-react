import { useRef, useState } from "react";
import type { PeopleSelectInstance, PeopleSelectOptionsLoader, PeopleSelectValue } from "@maple-design/ui-react/people-select";
import { enUS } from "@maple-design/ui-react/locale";

const directory = [
  { value: "lin", label: "Lin Chen" },
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];

const findPeople: PeopleSelectOptionsLoader = (query, { signal }) => {
  signal.throwIfAborted();
  const match = query.trim().toLowerCase();
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => {
      signal.removeEventListener("abort", abort);
      resolve(directory.filter(person =>
        person.value.includes(match) || person.label.toLowerCase().includes(match)
      ));
    }, match ? 320 : 150);
    function abort() {
      window.clearTimeout(timer);
      reject(signal.reason);
    }
    signal.addEventListener("abort", abort, { once: true });
  });
};

export default function LoadDirectoryPeople() {
  const field = useRef<PeopleSelectInstance>(null);
  const [value, setValue] = useState<PeopleSelectValue>("lin");
  const [status, setStatus] = useState("");
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 8 }}>
        <MpPeopleSelect ref={field} value={value} onValueChange={setValue} options={findPeople}
          aria-label="On-call contact" searchDelay={140}
          onLoadError={() => setStatus("Directory unavailable")}
          onSearch={() => setStatus("")} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <MpButton onClick={() => field.current?.focus()}>Focus directory</MpButton>
          <MpButton onClick={() => { setStatus(""); void field.current?.refresh(); }}>Refresh directory</MpButton>
        </div>
        <output aria-live="polite">{status || directory.find(person => person.value === value)?.label}</output>
      </div>
    </MpLocaleProvider>
  );
}
