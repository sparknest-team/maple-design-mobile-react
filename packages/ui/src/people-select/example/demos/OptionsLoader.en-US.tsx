import { useCallback, useState } from "react";
import type { PeopleSelectOption, PeopleSelectProps, PeopleSelectValue } from "@maple-design/ui-react/people-select";

const people: readonly PeopleSelectOption[] = [
  { value: "alice", label: "Alice", mobile: "13800000000" },
  { value: "bob", label: "Bob", mobile: "13900000000" },
  { value: "carol", label: "Carol", disabled: true },
];

export default function OptionsLoader() {
  const [personId, setPersonId] = useState<PeopleSelectValue>(null);
  const [errorText, setErrorText] = useState("");

  // Simulate a request; pass signal to fetch in a real service.
  const loadPeople = useCallback<Extract<PeopleSelectProps["options"], (...args: never[]) => unknown>>(async (query, { signal }) => {
    setErrorText("");
    await new Promise<void>((resolve) => setTimeout(resolve, 400));
    if (signal.aborted) {
      return [];
    }
    return people.filter((person) => person.label.toLowerCase().includes(query.toLowerCase()));
  }, []);

  function handleLoadError(error: unknown) {
    setErrorText(error instanceof Error ? error.message : String(error));
  }

  return (
    <MpSpace direction="column">
      <MpPeopleSelect
        value={personId}
        onChange={setPersonId}
        options={loadPeople}
        searchDelay={300}
        placeholder="Alice / Bob"
        clearable
        emptyValue={null}
        onLoadError={handleLoadError}
      />
      <p role="status">ID: {(typeof personId === "string" ? personId : null) ?? "—"}</p>
      {errorText ? <p role="alert">{errorText}</p> : null}
    </MpSpace>
  );
}
