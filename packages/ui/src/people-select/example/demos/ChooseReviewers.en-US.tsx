import { useState } from "react";
import type { PeopleSelectValue } from "@maple-design/ui-react/people-select";
import { enUS } from "@maple-design/ui-react/locale";

const directory = [
  { value: "lin", label: "Lin Chen" },
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];

export default function ChooseReviewers() {
  const [assignee, setAssignee] = useState<PeopleSelectValue>("lin");
  const [reviewers, setReviewers] = useState<PeopleSelectValue>(["ada"]);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 12 }}>
        <MpPeopleSelect aria-label="Assignee" options={directory} clearable
          value={assignee} onValueChange={setAssignee} />
        <MpPeopleSelect aria-label="Reviewers" options={directory} multiple clearable
          value={reviewers} onValueChange={setReviewers} />
        <div aria-live="polite">
          Selected reviewers: <MpPeopleSelect isLabel multiple value={reviewers} options={directory}
            emptyText="No reviewers" />
        </div>
      </div>
    </MpLocaleProvider>
  );
}
