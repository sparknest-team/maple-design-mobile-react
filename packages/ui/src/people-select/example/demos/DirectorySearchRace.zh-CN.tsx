import { useState } from "react";
import type { PeopleSelectOption, PeopleSelectValue } from "@maple-design/ui-react/people-select";

const people = new Map<string, PeopleSelectOption>([
  ["ada", {value: "ada", label: "艾达"}],
  ["bob", {value: "bob", label: "鲍勃"}],
]);

function loadPeople(query: string): Promise<PeopleSelectOption[]> | PeopleSelectOption[] {
  if (!query) return [{value: "lin", label: "陈琳"}];
  const match = people.get(query.toLowerCase());
  return new Promise(resolve => setTimeout(() => resolve(match ? [match] : []), 360));
}

export default function DirectorySearchRace() {
  const [person, setPerson] = useState<PeopleSelectValue>("lin");
  const [sent, setSent] = useState("");
  return <div>
    <p>先搜索 ada，看到已发送后将搜索词改为 bob。</p>
    <MpPeopleSelect editMode="direct" filterable value={person} onValueChange={setPerson}
      aria-label="选择值班人员" options={loadPeople} searchDelay={650} onSearch={setSent} />
    <p role="status">{sent ? "已发送 " + sent : "尚未发送"}</p>
  </div>;
}
