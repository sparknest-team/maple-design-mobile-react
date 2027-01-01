# PeopleSelect

Use a person ID or an ordered array of IDs as the selection. Supply candidates through options. Use `readPretty` for read mode and `fallbackOption` to resolve names and avatars for missing candidates.

An overlay keeps multiple selections as a draft until confirmation. The editor retains the names of draft selections as new search results arrive. Set `fallbackOption={false}` to omit fallback options in the editor. The closed reference displays `emptyText` (default `'-'`) for each unmatched ID in selection order.

## Review owners

```tsx
import { useState } from "react";
import type { PeopleSelectValue } from "@maple-design/ui-react/people-select";

const people = [{ value: "lin", label: "Lin Chen" }, { value: "ada", label: "Ada" }];

export default function ReviewOwners() {
  const [owners, setOwners] = useState<PeopleSelectValue>(["lin"]);
  return <>
    <MpPeopleSelect aria-label="Review owners" multiple clearable options={people} value={owners} onChange={setOwners} />
    <MpPeopleSelect readPretty multiple options={people} value={owners} />
  </>;
}
```

## Switching directories

Replacing the loader cancels the previous request and starts the new directory with an empty query. Call refresh() on the component ref to reload the initial candidates.

```tsx
import { useState } from "react";
import type { PeopleSelectProps } from "@maple-design/ui-react/people-select";

const directories = [
  [{ value: "lin", label: "Lin Chen" }],
  [{ value: "ada", label: "Ada" }],
];
const loaders: Extract<PeopleSelectProps["options"], (...args: never[]) => unknown>[] = directories.map(people =>
  async (query, { signal }) => {
    signal.throwIfAborted();
    return people.filter(person => person.label.toLowerCase().includes(query.toLowerCase()));
  }
);

export default function TeamDirectory() {
  const [team, setTeam] = useState(0);
  return <section>
    <MpButton onClick={() => setTeam(current => 1 - current)}>Switch teams</MpButton>
    <output>Team {team + 1}</output>
    <MpPeopleSelect aria-label="Reviewer" editMode="direct" options={loaders[team]} clearable />
  </section>;
}
```

Import `peopleSelectProps` from the package root or the `/people-select` subpath. An omitted initial value is an empty string in single mode and a fresh array in multiple mode. Use `PeopleSelect.setPropsDefaults` for defaults and instance props for overrides.

Use `PeopleSelectSlots` to type custom person labels, read views, and contact actions. `PeopleSelectEmits` types event handlers, including option loading and contact action failures. A `PeopleSelectExpose` ref provides `focus()`, `blur()`, and asynchronous `refresh()`.

## Changing a search query

While the next query is waiting to be sent, results from the previous request cannot become candidates. The mock service still returns the older response. [Options loader example](../example/demos/OptionsLoader.en-US.tsx)

[API reference](api.en-US.md)
