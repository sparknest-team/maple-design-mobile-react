import { useState } from "react";
import type { PeopleSelectOptionsLoader } from "@maple-design/ui-react/people-select";
import { enUS } from "@maple-design/ui-react/locale";

const directories = [
  [{ value: "lin", label: "Lin Chen" }],
  [{ value: "ada", label: "Ada" }],
];
const loaders: PeopleSelectOptionsLoader[] = directories.map(people =>
  async (query, { signal }) => {
    signal.throwIfAborted();
    return people.filter(person => person.label.toLowerCase().includes(query.toLowerCase()));
  }
);

export default function TeamDirectory() {
  const [team, setTeam] = useState(0);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <MpSpace direction="column" size={12}>
        <MpSpace align="center" size={12}>
          <MpButton onClick={() => setTeam(current => 1 - current)}>Switch teams</MpButton>
          <output>Team {team + 1}</output>
        </MpSpace>
        <MpPeopleSelect aria-label="Reviewer" editMode="direct" options={loaders[team]} clearable />
      </MpSpace>
    </MpLocaleProvider>
  );
}
