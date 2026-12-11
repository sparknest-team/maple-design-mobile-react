import { useState } from "react";
import type { PeopleSelectOptionsLoader } from "@maple-design/ui-react/people-select";

const directories = [
  [{ value: "lin", label: "林晨" }],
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
    <MpSpace direction="column" size={12}>
      <MpSpace align="center" size={12}>
        <MpButton onClick={() => setTeam(current => 1 - current)}>切换团队</MpButton>
        <output>团队 {team + 1}</output>
      </MpSpace>
      <MpPeopleSelect aria-label="审核人员" editMode="direct" options={loaders[team]} clearable />
    </MpSpace>
  );
}
