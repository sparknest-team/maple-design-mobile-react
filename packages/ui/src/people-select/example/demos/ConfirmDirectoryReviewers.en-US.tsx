import { useState } from "react";
import type { PeopleSelectOptionsLoader, PeopleSelectValue } from "@maple-design/ui-react/people-select";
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

export default function ConfirmDirectoryReviewers() {
  const [reviewers, setReviewers] = useState<PeopleSelectValue>(["lin"]);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div>
        <MpPeopleSelect editMode="popup" aria-label="Set reviewers" options={findPeople}
          value={reviewers} onValueChange={setReviewers} multiple clearable searchDelay={140} />
        <div aria-live="polite" style={{ marginTop: 8 }}>
          Committed reviewers: <MpPeopleSelect isLabel multiple value={reviewers} options={directory}
            emptyText="No reviewers" />
        </div>
      </div>
    </MpLocaleProvider>
  );
}
