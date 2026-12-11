import { useState } from "react";
import type { PeopleSelectOption, PeopleSelectValue } from "@maple-design/ui-react/people-select";

const people = new Map<string, PeopleSelectOption>([
  ["ada", {value: "ada", label: "Ada Lovelace"}],
  ["bob", {value: "bob", label: "Bob Reed"}],
]);

function loadPeople(query: string): Promise<PeopleSelectOption[]> | PeopleSelectOption[] {
  if (!query) return [{value: "lin", label: "Lin Chen"}];
  const match = people.get(query.toLowerCase());
  return new Promise(resolve => setTimeout(() => resolve(match ? [match] : []), 360));
}

export default function DirectorySearchRace() {
  const [person, setPerson] = useState<PeopleSelectValue>("lin");
  const [sent, setSent] = useState("");
  return <div>
    <p>Search for ada, then change the query to bob after the first request is sent.</p>
    <MpPeopleSelect editMode="direct" filterable value={person} onValueChange={setPerson}
      aria-label="Choose a person on duty" options={loadPeople} searchDelay={650} onSearch={setSent} />
    <p role="status">{sent ? "Sent " + sent : "No query sent"}</p>
  </div>;
}
