import { useState } from "react";
import type { PeopleSelectValue } from "@maple-design/ui-react/people-select";

const people = [{ value: "lin", label: "林晨" }, { value: "ada", label: "Ada" }];

export default function ReviewOwners() {
  const [owners, setOwners] = useState<PeopleSelectValue>(["lin"]);
  return <>
    <MpPeopleSelect aria-label="审核负责人" multiple clearable options={people} value={owners} onValueChange={setOwners} />
    <MpPeopleSelect isLabel multiple options={people} value={owners} />
  </>;
}
