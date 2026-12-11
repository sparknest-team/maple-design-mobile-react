import { useState } from "react";
import type { PeopleSelectValue } from "@maple-design/ui-react/people-select";

const people = [{ value: "lin", label: "Lin Chen" }, { value: "ada", label: "Ada" }];

export default function ReviewOwners() {
  const [owners, setOwners] = useState<PeopleSelectValue>(["lin"]);
  return <>
    <MpPeopleSelect aria-label="Review owners" multiple clearable options={people} value={owners} onValueChange={setOwners} />
    <MpPeopleSelect isLabel multiple options={people} value={owners} />
  </>;
}
