import { useState } from "react";
import type { PeopleSelectOption, PeopleSelectProps, PeopleSelectValue } from "@maple-design/ui-react/people-select";

const people: readonly PeopleSelectOption[] = [
  { value: "alice", label: "Alice" },
  { value: "bob", label: "Bob" },
  { value: "carol", label: "Carol" },
  { value: "david", label: "David", disabled: true },
];

const loadPeople: Extract<PeopleSelectProps["options"], (...args: never[]) => unknown> = async (query, { signal }) => {
  await new Promise<void>((resolve) => setTimeout(resolve, 200));
  if (signal.aborted) {
    return [];
  }
  return people.filter((person) => person.label.toLowerCase().includes(query.toLowerCase()));
};

export default function Multiple() {
  const [personId, setPersonId] = useState<PeopleSelectValue>("alice");
  const [personIds, setPersonIds] = useState<string[]>(["alice", "bob"]);

  return (
    <MpSpace direction="column">
      <p>Single person</p>
      <MpPeopleSelect value={personId} onChange={setPersonId} options={people} clearable emptyValue={null} />
      <p>Multiple people (async search)</p>
      <MpPeopleSelect
        value={personIds}
        onChange={(next) => setPersonIds(Array.isArray(next) ? next : [])}
        options={loadPeople}
        multiple
        clearable
      />
      <p role="status">IDs: {personIds.join(", ") || "—"}</p>
      <MpPeopleSelect value={personIds} options={people} multiple readPretty />
    </MpSpace>
  );
}
