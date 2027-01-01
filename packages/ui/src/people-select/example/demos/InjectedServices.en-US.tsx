import { useEffect, useState } from "react";
import type { PeopleSelectOption, PeopleSelectProps, PeopleSelectValue } from "@maple-design/ui-react/people-select";

const people: readonly PeopleSelectOption[] = [
  {
    value: "alice",
    label: "Alice",
    mobile: "13800000000",
    avatar:
      'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="24" height="24"%3E%3Ccircle cx="12" cy="12" r="12" fill="%236579af"/%3E%3C/svg%3E',
  },
  { value: "bob", label: "Bob", mobile: "13900000000" },
];

const options: Extract<PeopleSelectProps["options"], (...args: never[]) => unknown> = async (query, { signal }) => {
  await new Promise<void>((resolve) => setTimeout(resolve, 200));
  if (signal.aborted) {
    return [];
  }
  return people.filter((person) => person.label.toLowerCase().includes(query.toLowerCase()));
};

export default function InjectedServices() {
  const [personId, setPersonId] = useState<PeopleSelectValue>("alice");
  const [log, setLog] = useState("");
  const [displayed, setDisplayed] = useState<Record<string, PeopleSelectOption>>({});

  // Simulated detail request: update display data without changing candidates.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDisplayed((prev) => ({ ...prev, alice: people[0] }));
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const fallbackOption = (id: string) => displayed[id] ?? { value: id, label: id };

  async function call(person: PeopleSelectOption) {
    setLog(`Call: ${person.mobile || person.value}`);
  }

  async function chat(person: PeopleSelectOption) {
    setLog(`Chat: ${person.value}`);
  }

  return (
    <MpSpace direction="column">
      <MpPeopleSelect
        value={personId}
        onChange={setPersonId}
        options={options}
        fallbackOption={fallbackOption}
        clearable
        emptyValue={null}
      />
      <MpPeopleSelect
        value={personId}
        fallbackOption={fallbackOption}
        showPhone
        showChat
        call={call}
        chat={chat}
        readPretty
      />
      <p role="status">{log}</p>
    </MpSpace>
  );
}
